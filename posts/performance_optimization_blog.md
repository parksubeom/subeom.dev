---
slug: "code-level-performance-optimization"
title: "대학 시간표 앱의 API 호출과 React 렌더링을 최적화한 기록"
excerpt: "대학 시간표 앱에 API 병렬화, 메모이제이션, 렌더링 격리를 적용해 Lighthouse 성능 점수를 68점에서 100점으로 올린 과정입니다."
tags: ["React", "Performance", "Optimization", "Memoization", "렌더링 최적화"]
category: "성능 개선 / React"
date: "2025-12-27"
---

## 프로젝트 개요

대학 시간표 관리 애플리케이션의 성능을 측정하고, 병목 지점을 찾아 하나씩 고친 프로젝트입니다. 검색 다이얼로그의 API 호출부터 시간표의 렌더링 격리까지, 사용자가 실제로 느끼는 지연을 줄이는 데 집중했습니다.

### 개발 기간
약 3주 (2025.12)

### 성능 개선 결과

| 구분 | 최적화 전 | 최적화 후 |
|------|----------|----------|
| Lighthouse 성능 점수 | 68점 | 100점 |
| LCP (최대 콘텐츠 렌더링) | 2.89s | 1.2s |
| 초기 API 호출 시간 | 6회 (순차) | 2회 (병렬) |

---

## 1일차: 검색 다이얼로그(SearchDialog) 최적화

### API 호출 병렬화 및 중복 제거

**문제 분석**

```typescript
// Before: await로 인한 순차 실행
const fetchAllLectures = async () => await Promise.all([
  (console.log('API Call 1'), await fetchMajors()),
  (console.log('API Call 2'), await fetchLiberalArts()),
  // ... 동일한 API를 총 6번 중복 호출
]);
```

- `Promise.all` 안에서 `await` 키워드를 써서 API가 순차적으로 호출됨
- 동일한 리소스(`fetchMajors`, `fetchLiberalArts`)를 3번씩 중복 호출
- LCP가 2.89s로 측정되어 초기 로딩이 늦음

**해결 방법**

```typescript
// After: Promise를 먼저 생성하여 병렬 실행
const fetchAllLectures = async () => {
  const start = performance.now();
  
  // 1. Promise 객체를 먼저 생성 (호출 시작)
  const majorsPromise = fetchMajors();
  const liberalArtsPromise = fetchLiberalArts();

  // 2. Promise.all로 병렬 대기
  const results = await Promise.all([
    majorsPromise,
    liberalArtsPromise
  ]);

  console.log(`API 완료: ${performance.now() - start}ms`);
  return results;
};
```

**개선 효과**
- 네트워크 순차 대기를 없애 초기 로딩 시간을 줄임 (API 호출 6회 순차 → 2회 병렬)
- 중복 호출을 없애 서버 부하를 줄임

---

### 검색 필터링 연산 메모이제이션

**문제 분석**

```typescript
// Before: 렌더링마다 매번 실행
const getFilteredLectures = () => {
  const { query = '', credits, ... } = searchOptions;
  return lectures
    .filter(lecture => ...)
    // 수천 번의 루프와 파싱 작업
}
const filteredLectures = getFilteredLectures();
```

- 입력, 스크롤 등으로 컴포넌트가 리렌더링될 때마다 필터링 함수가 다시 실행됨
- 강의 데이터 수천 개를 대상으로 필터링과 문자열 파싱 같은 무거운 연산을 반복
- 검색어를 한 글자 입력할 때마다 이 연산이 메인 스레드를 점유해 입력이 지연됨

**해결 방법**

```typescript
// After: useMemo로 의존성 변경 시만 재계산
const filteredLectures = useMemo(() => {
  const { query = '', credits, ... } = searchOptions;
  return lectures
    .filter(lecture => ...)
}, [searchOptions, lectures]);
```

**개선 효과**
- 검색어를 입력할 때 생기던 끊김이 사라짐
- 검색 조건이나 강의 데이터가 바뀔 때만 다시 계산하므로 메인 스레드 부하가 줄고 UI 반응이 빨라짐

---

### 검색 필터 UI 분리 및 불필요한 리렌더링 방지

**문제 분석**

![변경 전 구조](https://github.com/user-attachments/assets/67f4cb51-da9a-44ff-ba4b-90ef7d84f8e4)

```tsx
const SearchDialog = () => {
  const [page, setPage] = useState(1);
   
  // 렌더링마다 매번 재연산
  const allMajors = [...new Set(lectures.map(...))];
  const changeSearchOption = (...) => { ... }; // 매번 새로운 참조 생성

  return (
    <Stack>
      {/* page 변경 시 필터 UI도 함께 렌더링됨 */}
      <Input />
      <CheckboxGroup>
        {/* 수백 개의 전공 리스트가 매번 재생성 */}
      </CheckboxGroup>
    </Stack>
  );
}
```

- 무한 스크롤로 페이지 상태가 바뀌면 `SearchDialog` 전체가 리렌더링됨
- 바뀐 것이 없는 검색 옵션 영역까지 매번 다시 만들어짐
- 전공 목록을 만드는 로직이 렌더링마다 다시 실행됨

**해결 방법**

![변경 후 구조](https://github.com/user-attachments/assets/b39eb5df-62a5-4ee2-bdbc-057742fff5d6)

```tsx
// 1. 별도 컴포넌트로 분리 및 React.memo 적용
const SearchFilter = memo(({ 
  searchOptions, 
  changeSearchOption, 
  allMajors 
}) => {
  return (
    <Stack>
      <Input />
      <CheckboxGroup />
    </Stack>
  );
});

const SearchDialog = () => {
  // 2. 데이터 연산 최적화 (참조 안정화)
  const allMajors = useMemo(() => 
    [...new Set(lectures.map(l => l.major))], 
    [lectures]
  );
  
  // 3. 핸들러 최적화
  const changeSearchOption = useCallback((key, value) => {
    setSearchOptions(prev => ({ ...prev, [key]: value }));
  }, []);

  return (
    <Stack>
      {/* 페이지가 변해도 props가 동일하므로 리렌더링 건너뜀 */}
      <SearchFilter 
        searchOptions={searchOptions}
        changeSearchOption={changeSearchOption}
        allMajors={allMajors}
      />
    </Stack>
  );
}
```

**개선 효과**
- 스크롤할 때 검색 필터 영역의 불필요한 리렌더링이 0회로 줄어듦
- 필터 UI를 별도 컴포넌트로 떼어내 구조가 단순해지고 읽고 고치기 쉬워짐

---

### 콜백 Ref 패턴으로 무한 스크롤 초기화 타이밍 이슈 해결

**문제 분석**

```tsx
// Before: useRef는 변화 감지 불가
const loaderRef = useRef(null);

useEffect(() => {
  if (!loaderRef.current) return; // null이면 그냥 종료
  
  const observer = new IntersectionObserver(...);
  observer.observe(loaderRef.current);
}, [searchInfo]);
```

- 모달로 렌더링되기 때문에 `useEffect`가 처음 실행될 때 DOM 요소가 아직 `null`임
- `useRef`는 리렌더링을 일으키지 않아서 DOM이 생긴 뒤에도 `useEffect`가 다시 실행되지 않음
- 그 결과 무한 스크롤이 작동하지 않음

**해결 방법**

```tsx
// After: useState로 DOM 생성 시 리렌더링 트리거
const [loader, setLoader] = useState(null);

useEffect(() => {
  if (!loader) return; // loader 상태가 업데이트되면 다시 실행
  
  const observer = new IntersectionObserver(...);
  observer.observe(loader);
}, [loader]); 

// JSX: ref 속성에 상태 설정 함수 전달
<Box ref={setLoader} />
```

**배운 점**
- `useRef`는 값이 바뀌어도 컴포넌트를 다시 그리지 않음
- `useState`는 상태가 바뀌면 다시 그리므로 변화를 감지할 수 있음
- 콜백 Ref: JSX의 `ref` 속성에 함수를 넘기면 DOM이 만들어질 때 그 함수가 호출됨

---

### API 호출 시점 지연

**문제 분석**

![변경 전](https://github.com/user-attachments/assets/813a97ad-fe48-4bcc-a1d8-61ec29e85219)

```tsx
// Before: 컴포넌트 마운트 시 무조건 실행
useEffect(() => {
  fetchAllLectures().then(...);
}, []);
```

- 컴포넌트가 화면에 나타나자마자 대용량 데이터를 요청함
- 페이지 초기 로딩 중에 당장 필요 없는 요청이 네트워크 대역폭을 차지함
- 사용자가 검색 버튼을 누르기 전까지는 이 데이터가 필요하지 않음

**해결 방법**

![변경 후](https://github.com/user-attachments/assets/9000597b-bd6c-47b0-a081-b4594f648db1)

```tsx
// After: 모달이 열릴 때만 데이터 로딩
useEffect(() => {
  // 모달이 열리지 않았거나 이미 데이터를 가져온 경우 중단
  if (!searchInfo || lectures.length > 0) return;

  // 모달이 열리는 순간 데이터 로딩 시작
  fetchAllLectures().then(...);
}, [searchInfo]);
```

**개선 효과**
- 초기 페이지 로딩 때 생기던 네트워크 병목이 사라짐
- LCP(최대 콘텐츠 렌더링 시간) 지표 개선
- 사용자가 모달을 열 때 데이터를 불러오도록 바꿔 체감 성능이 나아짐

---

### 검색 필터 렌더링 최적화

**문제 분석**

![변경 전](https://github.com/user-attachments/assets/a61d7692-ae9f-4a57-b021-95945ee5f4ff)

```tsx
const SearchFilter = memo(({ searchOptions, ... }) => {
  return (
    <Stack>
      <Input ... />
      {/* 인라인 핸들러로 매번 새로운 함수 생성 */}
      <CheckboxGroup onChange={(v) => changeSearchOption("majors", v)}>
        {/* 수백 개의 전공 리스트가 매번 재생성 */}
      </CheckboxGroup>
    </Stack>
  );
});
```

- 검색어를 입력하면 필터 컴포넌트 전체가 다시 그려짐
- 한 글자 입력할 때마다 체크박스 수백 개의 가상 DOM이 다시 만들어짐
- 인라인 함수의 참조가 렌더링마다 바뀌어 `React.memo`가 작동하지 않음

**해결 방법**

![변경 후](https://github.com/user-attachments/assets/81975216-83ff-4eeb-a32f-c5498a53cf5f)

```tsx
// 1. 컴포넌트 쪼개기 및 메모이제이션
const MajorCheckboxGroup = memo(({ 
  majors, 
  onChange 
}) => {
  return (
    <CheckboxGroup onChange={onChange}>
      {majors.map(major => <Checkbox key={major} value={major} />)}
    </CheckboxGroup>
  );
});

const SearchFilter = memo(({ searchOptions, ... }) => {
  // 2. 핸들러 참조 안정화
  const handleChangeMajors = useCallback(
    (v) => changeSearchOption("majors", v),
    []
  );

  return (
    <Stack>
      <Input ... /> {/* 검색어 입력 시 이 부분만 리렌더링 */}
      {/* props가 변경되지 않아 렌더링 건너뜀 */}
      <MajorCheckboxGroup 
        majors={allMajors}
        onChange={handleChangeMajors} 
      />
    </Stack>
  );
});
```

**개선 효과**
- 검색어를 입력하면 입력창만 리렌더링되고 전공 체크박스 목록은 렌더링을 건너뛰어 CPU 사용량이 줄어듦
- 사용자가 느끼던 입력 지연이 사라짐

---

### 데이터 전처리로 필터링 연산 줄이기

**문제 분석**

- 필터링할 때마다 강의 객체 수천 개에 대해 문자열 파싱을 다시 실행함
- 문자열 파싱은 비용이 큰 연산이라 메인 스레드를 오래 점유함

**해결 방법**

```typescript
// Before: 필터링 시마다 파싱 수행 (N × 파싱비용)
lectures.filter(lecture => {
  const schedules = parseSchedule(lecture.schedule); // 매번 파싱
  return schedules.some(...);
});

// After: 데이터 로드 시 단 1회만 파싱 (전처리)
setLectures(
  data.map((l) => ({
    ...l,
    schedules: l.schedule ? parseSchedule(l.schedule) : [],
  }))
);

// 필터링 시에는 이미 계산된 값만 참조 (N)
lectures.filter(lecture => lecture.schedules.some(...));
```

파싱처럼 비싼 계산은 렌더링 경로 밖으로 빼서, 데이터를 불러올 때 한 번만 하도록 했습니다.

**개선 효과**
- 필터링 비용이 N × 파싱비용에서 N으로 줄어 검색과 필터 반응이 빨라짐
- 데이터가 늘어나도 필터링할 때는 파싱 비용이 붙지 않는 구조가 됨

---

### 문자열 검색 전처리

**문제 분석**

```typescript
// Before: 매 필터링 루프마다 문자열 변환
lectures.filter(lecture => 
  lecture.title.toLowerCase().includes(query.toLowerCase())
);
```

- 필터링 로직 안에서 소문자 변환 함수를 매번 호출함
- 검색어를 입력할 때마다 임시 문자열 객체 수천 개가 만들어졌다가 버려짐
- 가비지 컬렉션이 자주 일어나 메인 스레드가 잠깐씩 멈춤

**해결 방법**

```typescript
// After: 데이터 로드 시 단 1회만 문자열 전처리
const processedLectures = lectures.map(lecture => ({
  ...lecture,
  titleLower: lecture.title.toLowerCase()
}));

// 필터링 시에는 변환 없이 비교만 수행
processedLectures.filter(lecture => 
  lecture.titleLower.includes(queryLower)
);
```

**개선 효과**
- 검색할 때 메모리 사용량 그래프가 급격히 오르내리던 현상이 사라짐
- 빠르게 연달아 타이핑해도 입력이 끊기지 않음

---

### 필터링 로직의 가독성과 연산량 개선

**문제 분석**

```typescript
// Before: 모든 조건이 하나로 결합된 구조
return lectures.filter(lecture =>
  (!query || lecture.title.includes(query)) &&
  (grades.length === 0 || grades.includes(lecture.grade)) &&
  (days.length === 0 || lecture.schedules.some(s => days.includes(s.day))) &&
  // ... 더 많은 조건들
);
```

- 조건 여러 개가 긴 표현식 하나로 묶여 있어 로직을 파악하기 어려움
- 조건별로 실행 순서를 정하거나 최적화하기 어려움

**해결 방법**

```typescript
// After: 보호 구문 패턴으로 조기 종료
return lectures.filter(lecture => {
  // 1. 가장 빠르게 판단 가능한 조건부터 검사
  if (query && !lecture.titleLower.includes(query)) return false;
  
  // 2. 비용이 적은 조건
  if (grades.length > 0 && !grades.includes(lecture.grade)) return false;
  
  // 3. 비용이 큰 조건 (배열 순회)
  if (days.length > 0 && !lecture.schedules.some(s => days.includes(s.day))) {
    return false;
  }
  
  return true;
});
```

**개선 효과**
- 조건 하나라도 맞지 않으면 바로 반환해 뒤의 조건은 검사하지 않음
- 조건이 한 줄씩 나뉘어 읽기 쉽고 디버깅도 빨라짐
- 필터 조건을 추가할 때 기존 로직은 그대로 두고 구문 하나만 더하면 됨

---

## 2일차: 시간표(ScheduleTable) 최적화

### 메모이제이션으로 컴포넌트 리렌더링 막기

**문제 분석**

```tsx
// Before: 핸들러가 매번 새로 생성
const ScheduleTable = ({ schedules }) => {
  const handleClick = (time) => {
    // 클릭 처리 로직
  };
  
  return (
    <>
      {schedules.map(schedule => (
        <Schedule 
          key={schedule.id}
          data={schedule}
          onClick={handleClick} // 매번 새로운 참조
        />
      ))}
    </>
  );
};
```

- 최상위 컴포넌트의 상태가 바뀌면 하위 시간표 컴포넌트가 모두 리렌더링됨
- 이벤트 핸들러가 렌더링마다 새로 만들어져 자식 컴포넌트는 props가 바뀐 것으로 인식함

**해결 방법**

```tsx
// 1. 핸들러 참조 고정
const ScheduleTable = memo(({ schedules }) => {
  const handleScheduleTimeClick = useCallback((time) => {
    // 클릭 처리 로직
  }, []);
  
  return (
    <>
      {schedules.map(schedule => (
        <DraggableSchedule 
          key={schedule.id}
          data={schedule}
          onClick={handleScheduleTimeClick}
        />
      ))}
    </>
  );
});

// 2. 렌더링 방어막 구축 (커스텀 비교 함수)
const DraggableSchedule = memo(({ data, bg, onClick }) => {
  return <div onClick={onClick}>{/* ... */}</div>;
}, (prev, next) => 
  prev.data === next.data && prev.bg === next.bg
);
```

**개선 효과**
- 모달을 열 때 시간표 컴포넌트의 불필요한 리렌더링이 0회로 줄어듦
- 시간표 렌더링에 막히던 모달 애니메이션과 반응이 바로 나아짐

---

### 드래그 앤 드롭 렌더링 격리와 배경 분리

**문제 분석**

![변경 전 구조](https://github.com/user-attachments/assets/e357db7d-12ed-4bf8-b02c-5c36d59a8d30)

```tsx
// Before: 전역 상태 관리
// App.tsx
<ScheduleDndProvider> {/* 전역에서 관리 */}
  <ScheduleTables />
</ScheduleDndProvider>

// ScheduleTable.tsx
const ScheduleTable = memo(({ schedules }) => {
  const dndContext = useDndContext(); // 전역 컨텍스트 구독
  
  return (
    <Grid>
      {/* 배경과 컨텐츠가 결합되어 있어 함께 리렌더링 */}
      {DAY_LABELS.map(day => <GridCell key={day} />)} 
      {schedules.map(schedule => <Schedule key={schedule.id} />)}
    </Grid>
  );
});
```

- 드래그 상태 관리자가 최상위에 있어서, 테이블 하나를 드래그해도 모든 테이블이 리렌더링됨
- 드래그 중이거나 데이터가 바뀔 때마다 변하지 않는 배경 그리드(요일/시간 칸) 수백 개가 다시 만들어짐

**해결 방법**

![변경 후 구조](https://github.com/user-attachments/assets/112484bc-10c8-4f77-bdfd-4af9096bbb9a)

```tsx
// After: 개별 상태 관리 및 컴포넌트 분리
// App.tsx
// <ScheduleDndProvider> 제거 (각 테이블이 독립적으로 관리)

// 1. 정적 배경 분리 (메모이제이션)
const GridBackground = memo(() => (
  <>
    {DAY_LABELS.map(day => <GridCell key={day} label={day} />)}
    {TIME_SLOTS.map(time => <GridCell key={time} label={time} />)}
  </>
));

// 2. 개별 상태 관리 적용
export const ScheduleTable = memo(({ schedules }) => {
  return (
    <DndContext> {/* 이 테이블만의 독립된 드래그 컨텍스트 */}
      <Grid>
        <GridBackground /> {/* 배경은 렌더링 생략 */}
        {schedules.map(schedule => (
          <DraggableSchedule key={schedule.id} data={schedule} />
        ))}
      </Grid>
    </DndContext>
  );
});
```

드래그 상태는 그 상태를 사용하는 가장 가까운 위치, 즉 각 테이블 안으로 옮겼습니다.

**개선 효과**
- 테이블 하나를 조작해도 다른 테이블은 영향을 받지 않음
- 데이터가 바뀌어도 배경 그리드는 다시 그려지지 않음
- 드래그할 때 메인 스레드 부하가 줄어 움직임이 부드러워짐

---

## 3일차: 접근성 최적화

### 메인 랜드마크 설정

**문제 분석**

- 진단 도구에서 문서에 주요 랜드마크가 없다는 경고가 뜸
- 페이지의 주요 콘텐츠 영역이 모두 의미 없는 `div` 태그로 되어 있음
- 스크린 리더 사용자가 본문 영역을 찾거나 바로 이동하기 어려움

**해결 방법**

```tsx
// Before: 기본 태그인 div로 렌더링
<Flex>
  {/* 시간표 목록 */}
</Flex>

// After: as props를 활용하여 실제 태그를 main으로 변경
<Flex as="main">
  {/* 시간표 목록 */}
</Flex>
```

**추가 개선 사항**
- 버튼 색상을 고대비 색상으로 바꿔 명도 대비를 WCAG 기준에 맞게 3.5:1 → 10.5:1로 높임

**개선 효과**
- 주요 랜드마크가 없다는 경고가 사라짐
- 스크린 리더 사용자가 본문을 더 빨리 찾을 수 있음

---

## 기술적 성장

### 1. memo와 참조 안정화

처음에는 `React.memo`로 감싸기만 하면 렌더링이 최적화될 줄 알았습니다. 그런데 프로파일러로 확인해 보니 리렌더링이 여전히 일어나고 있었고, 원인은 참조값(Reference)이 매번 바뀌는 데 있었습니다.

그래서 `React.memo`로 감싼 컴포넌트에 넘기는 핸들러는 `useCallback`으로, 계산한 값은 `useMemo`로 감싸 참조를 고정했습니다.

### 2. 메인 스레드를 쉬게 해주기

이전에는 코드가 순서대로 실행되는지만 신경 썼는데, 이번 작업에서는 메인 스레드를 얼마나 점유하는지가 체감 성능에 바로 영향을 줬습니다.

API는 병렬(`Promise.all`)로 호출하고, 무거운 데이터 가공은 렌더링 중이 아닌 데이터 로딩 시점에 미리 처리하는 전처리(Pre-calculation) 방식으로 바꿨습니다. 그러자 체감 속도가 확연히 빨라졌습니다.

### 3. 리액트와 DOM의 타이밍 맞추기

무한 스크롤을 구현할 때 `useRef`에 값이 할당되어도 리렌더링이 일어나지 않아 `IntersectionObserver`가 연결되지 않는 버그가 있었습니다.

DOM이 실제로 마운트되는 타이밍과 리액트의 상태 업데이트 타이밍이 다를 수 있다는 점이 원인이었고, Callback Ref 패턴으로 DOM이 생길 때 상태를 갱신하도록 해서 해결했습니다.

---

## 코드 품질

### 시간표 컴포넌트 나누기

`ScheduleTable` 컴포넌트가 너무 커져서 수정하기 어려운 상태였습니다. 이를 변하지 않는 배경(GridBackground)과 자주 변하는 강의(Schedule) 컴포넌트로 나누자, 코드가 읽기 쉬워졌고 데이터가 바뀌어도 배경 그리드는 다시 그려지지 않게 됐습니다.

### 상태는 필요한 곳에만 두기

처음에는 `DndContext`를 최상위에 두었는데, 드래그 이벤트가 생길 때마다 모든 테이블이 리렌더링되었습니다.

이를 각 테이블 안으로 옮겨 상태를 격리하자 불필요한 렌더링이 사라졌고 체감 성능도 바로 나아졌습니다.

### 복잡한 조건문 정리하기

검색 필터링 로직이 여러 `&&` 조건으로 길게 이어져 있어서 읽기도, 디버깅하기도 어려웠습니다.

이를 `if (!조건) return false` 형태의 Guard Clause 패턴으로 바꾸자 코드 흐름이 분명해졌고, 조건이 맞지 않으면 바로 끝나서 연산량도 줄었습니다.

---

## 마치며

이번 작업에서는 단계마다 왜 느린지를 먼저 확인하고, 그다음 빠르게 만들 방법을 찾았습니다. 실제로 바꾼 것을 정리하면 다음과 같습니다.

- `React.memo`만으로는 리렌더링이 줄지 않아, 넘기는 함수와 값의 참조를 고정함
- 무거운 연산을 렌더링 중이 아닌 데이터 로딩 시점으로 옮겨 메인 스레드 점유를 줄임
- 드래그 상태를 그 상태를 사용하는 테이블 안으로 옮김

