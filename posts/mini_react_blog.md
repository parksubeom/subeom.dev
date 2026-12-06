---
slug: "building-my-own-react"
title: "Virtual DOM부터 Hook까지 React를 직접 구현한 기록"
excerpt: "React의 Virtual DOM, Reconciliation, Hook 시스템을 TypeScript로 직접 구현하면서 겪은 버그와, React가 key와 Hook 규칙을 요구하는 이유를 정리했습니다."
tags: ["React", "Deep Dive", "TypeScript", "Virtual DOM", "Reconciliation"]
category: "학습 / React"
date: "2024-12-31"
---

## 프로젝트 개요

React의 핵심 동작 원리를 이해하려고 Virtual DOM, Reconciliation, Hook 시스템을 바닥부터 직접 구현한 프로젝트입니다. 만들면서 React가 key나 Hook 호출 순서 같은 규칙을 왜 강요하는지, 내부에서 어떻게 작동하는지 확인했습니다.

### 기술 스택
- TypeScript
- Vite
- Vitest

### 개발 기간
약 2주 (2024.12)

---

## 구현 단계

### Phase 1-2: VNode와 컨텍스트 시스템
JSX를 Reconciler가 다룰 수 있는 VNode 구조로 변환하고, 렌더링 컨텍스트를 관리하는 기반을 만들었습니다.

**주요 구현**
- `createElement`: JSX를 VNode로 변환
- `normalizeNode`: 텍스트/숫자/배열 자식 정규화
- 루트 컨텍스트와 훅 컨텍스트 관리

### Phase 3: DOM 인터페이스
VNode의 props를 실제 DOM 속성, 스타일, 이벤트로 변환하는 인터페이스를 구현했습니다.

**주요 구현**
- `setDomProps`: 초기 DOM 속성 적용
- `updateDomProps`: 변경된 속성만 업데이트
- 이벤트 리스너, 스타일, boolean 속성 처리

### Phase 4: 렌더 스케줄링
마이크로태스크 큐를 이용해 렌더링을 비동기로 처리하는 구조를 구현했습니다.

**주요 구현**
- `enqueue`: 마이크로태스크 큐 구성
- `enqueueRender`: 렌더 요청 배칭
- 루트 렌더 사이클 구현

### Phase 5: Reconciliation
Virtual DOM diff 알고리즘과 DOM 업데이트 로직을 구현했습니다.

**주요 구현**
- 마운트/업데이트/언마운트 처리
- key 기반 자식 비교 및 재배치
- anchor 기반 DOM 삽입 위치 계산

### Phase 6: Hook 시스템
상태와 사이드 이펙트를 다루는 Hook 시스템을 구현했습니다.

**주요 구현**
- `useState`: 상태 관리 및 리렌더링 트리거
- `useEffect`: 사이드 이펙트 관리 및 cleanup
- 훅 커서 증가 및 미사용 훅 정리

### Phase 7: 확장 Hook & 최적화
성능 최적화에 쓰는 Hook과 HOC를 추가로 구현했습니다.

**주요 구현**
- `useRef`, `useMemo`, `useCallback`
- `memo`, `deepMemo`: 컴포넌트 메모이제이션
- shallow/deep 비교 유틸리티

---

## 주요 트러블슈팅

### 1. HTML Attribute vs DOM Property

**문제 상황**

`<select>` 요소의 초기값이 URL 파라미터나 스토어 값과 다르게 표시되는 버그가 있었습니다.
- URL/스토어: `limit=20`, `sort=price_asc`
- 실제 화면: `limit=100`, `sort=name_asc` (마지막 option이 선택됨)

**원인 분석**

브라우저는 `<option>`에 `selected` attribute가 있으면 값이 `"false"`여도 선택된 것으로 처리했습니다. MiniReact는 attribute만 갱신했기 때문에, 브라우저가 렌더링한 뒤에 `setAttribute('selected', 'true')`를 호출해도 화면의 선택값은 바뀌지 않았습니다.

**해결 방법**

`selected`를 attribute 대신 DOM Property로 업데이트하도록 바꿨습니다.

```typescript
// core/dom.ts
const isProperty = (key: string) => 
  key === "value" || 
  key === "checked" || 
  key === "selected";

if (isProperty(key)) {
  (dom as any)[key] = value;
} else {
  dom.setAttribute(key, value);
}
```

**배운 점**
- HTML Attribute는 초기 상태만 나타내고, 현재 상태를 바꾸려면 DOM Property를 제어해야 합니다
- 그래서 위 코드에서는 value, checked, selected만 property로, 나머지는 attribute로 설정합니다
- E2E 테스트가 아니었다면 발견하지 못했을 버그였습니다

### 2. 컴포넌트 이동 시 훅 상태 초기화

**문제 상황**

`[Item, Item, Item, Footer]` 구조에서 중간 Item이 삭제되면서 Footer가 이동했고, 이때 Footer의 훅 상태가 초기화되었습니다.

**원인 분석**

Reconciliation 과정에서 컴포넌트가 이동할 때, 기존 경로의 훅 상태를 새 경로로 옮기지 못했습니다.

**해결 방법**

이동 중인 컴포넌트의 훅 상태를 `orphanedHooks`에 잠시 보관했다가, 컴포넌트가 새 경로에 마운트될 때 복원하도록 했습니다.

```typescript
// 컴포넌트 언마운트 시 훅 상태 보관
if (isMoving) {
  orphanedHooks.set(componentPath, hooks);
}

// 컴포넌트 마운트 시 훅 상태 복원
if (orphanedHooks.has(componentPath)) {
  restoreHooks(componentPath);
}
```

### 3. 순환 참조 해결

**문제 상황**

테스트는 모두 통과했지만, 실제 브라우저에서는 `hooks`와 `render` 모듈 사이의 순환 참조 때문에 앱이 제대로 구동되지 않았습니다.

**해결 방법**

의존성 주입(Dependency Injection) 방식으로 구조를 다시 설계했습니다. `useEffect`를 실제로 사용할 때만 스케줄링이 일어나도록 바꿔 불필요한 함수 호출을 없애고, 모듈마다 맡는 일을 분명히 나눴습니다.

**배운 점**
- 테스트가 통과해도 런타임에서는 앱이 동작하지 않을 수 있습니다
- 의존성 주입으로 역할을 나누고 모듈 간 결합도를 낮추자 순환 참조가 사라졌습니다

---

## 기술적 성장

### 1. React 규칙의 이유

직접 구현해 보니 React가 강요하는 규칙마다 구현상의 이유가 있었습니다.

- key는 Reconciliation에서 동일한 컴포넌트를 식별하는 데 씁니다
- 조건문이나 반복문 안에서 Hook을 쓰면 안 되는 이유는, 훅 커서 순서가 보장되어야 상태를 맞게 매칭할 수 있기 때문입니다
- Fragment는 DOM을 만들지 않고 자식을 묶는 논리적 컨테이너입니다

### 2. useState와 useRef의 차이

두 훅 모두 리렌더링 사이에 값을 유지하지만, 구현해 보면 값을 바꿀 때 리렌더링을 예약하느냐에서 갈립니다.

```typescript
// useState: 값 변경 시 리렌더링 트리거
function useState(initialValue) {
  const state = getHookState(initialValue);
  const setState = (newValue) => {
    state.value = newValue;
    enqueueRender(); // 리렌더링 스케줄링
  };
  return [state.value, setState];
}

// useRef: 값 변경 시 리렌더링 없음
function useRef(initialValue) {
  const ref = getHookState({ current: initialValue });
  return ref.value; // 동일한 객체 참조 유지
}
```

### 3. 최적화가 동작하는 방식

렌더링 최적화는 Hook과 Reconciler가 함께 동작해야 효과가 납니다.

- `useCallback`: 함수 참조를 고정
- `memo`: 고정된 참조를 비교하여 Reconciler가 렌더링을 건너뜀

둘 중 하나만 사용해서는 최적화가 되지 않습니다.

### 4. Props는 DOM을 바꾸는 명령

구현 코드에서 각 prop은 DOM 상태를 조작하는 명령으로 처리됩니다.

- `onClick={handler}`는 이벤트 리스너를 등록합니다
- `style={{ color: 'red' }}`는 DOM style 속성을 적용합니다
- `disabled={true}`는 DOM property를 설정합니다

선언적 UI에서는 props를 DOM에 얼마나 정확히 옮기느냐가 UI 전체의 안정성을 좌우합니다.

---

## 코드 품질

### 만족스러운 구현

**`useRef` 최적화**

처음에는 `useState`를 감싸는 쉬운 방법으로 만들었다가, 리팩토링하면서 리렌더링을 일으키지 않는 별도의 훅 타입을 정의했습니다. 값이 바뀌어도 렌더링을 예약하지 않으니 `useRef`의 목적에 맞습니다.

### 개선 가능한 부분

**DOM 조작 추상화**

`core/dom.ts`는 지금도 제 역할을 하지만, `setAttribute`와 프로퍼티 설정 로직을 더 명확한 인터페이스로 나누면 유지보수가 쉬워질 것 같습니다.

---

## 이 프로젝트에서 배운 것

### 1. 계층별 필요 지식

어떤 계층을 만드느냐에 따라 필요한 지식의 깊이가 달라집니다. 한 영역을 더 깊이 알고 싶으면 그 영역의 핵심 개념만 직접 구현해 보면 됩니다. 이번에 React의 핵심 동작만 만들어 본 것처럼, 상태관리, CSS Framework, SSR, 번들러도 전부 구현할 필요 없이 핵심만 만들어 보면 훨씬 쉽게 이해할 수 있습니다.

### 2. 테스트와 실제 환경의 차이

단위 테스트가 모두 통과해도 실제 런타임에서는 예상하지 못한 문제가 생길 수 있습니다. 순환 참조는 테스트를 모두 통과한 뒤 브라우저에서 드러났고, `<select>` 선택값 버그는 E2E 테스트가 아니었다면 찾지 못했을 것입니다.

---

## 멘토 피드백

> "HTML Attribute와 DOM Property의 결정적 차이를 깨달은 부분이 인상깊었어요. 이런 삽질(?)에서 얻는 지식이 진짜 몸에 새겨진다 생각해요."

> "isProperty 화이트리스트 방식은 현재로서는 적절한 선택이에요. 다만 그때 고민해볼 건 '이 속성이 Property인지 Attribute인지'를 매번 하드코딩할 게 아니라, 해당 DOM 요소에 실제로 그 프로퍼티가 존재하는지(key in element)를 런타임에 체크하는 방식도 있어요."

> "내가 어떤 계층을 만들고 있느냐에 따라 필요한 지식의 깊이가 달라진다는 걸 느꼈기를 바래요. 핵심만 만들어보면 훨씬 쉽게 이해할 수 있다는 방법을 이번에 배웠기를 바랍니다."

---

## 마치며

React를 따라 만들면서 왜 이런 API가 필요한지, 왜 이런 제약이 있는지를 구현 코드로 하나씩 확인했습니다.