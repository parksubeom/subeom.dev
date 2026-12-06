---
slug: "llm-cost-4-stage-gate"
title: "claude-distill의 세션당 LLM 비용을 4단 게이트로 약 10배 줄였다"
excerpt: "세션마다 자동 실행되는 Stop hook의 비용을 재귀 가드, dedup, 휴리스틱, Haiku 순서의 4단 게이트로 미리 걸렀다. 본 추출 호출 비율을 약 10%로 줄여 세션당 평균 비용을 $0 가까이로 낮췄다."
tags: ["LLM", "Cost Optimization", "Claude API", "Heuristics", "System Design"]
category: "비용 최적화 / Claude API"
date: "2026-05-11"
---

## 세션마다 자동으로 분석하면 드는 비용

[claude-distill](https://www.npmjs.com/package/claude-distill)은 세션이 끝날 때마다 transcript를 자동으로 분석해 knowledge.md, gotchas.md에 entry를 쌓는 npm CLI다. 사용자는 처음 `init`을 한 번 실행한 뒤로는 아무것도 하지 않아도 된다.

문제는 자동 실행에 드는 비용이었다. 매 세션 transcript를 그대로 Sonnet으로 분석하면 세션당 약 $0.10이 든다. 하루 평균 5~10 세션이면 한 달에 $15~30이다. 혼자 쓰기에도 부담이고 남에게 추천하기는 더 부담스럽다. 사용자 손이 가지 않는 도구라면 비용도 0에 가까워야 한다고 보고 설계를 시작했다.

아래는 본 추출 호출 비율을 약 10%로 줄여 세션당 평균 비용을 $0 가까이로 낮춘 4단 게이트 설계다.

## 대부분의 세션에는 남길 내용이 없다는 가정

하루에 Claude와 5~10 세션을 한다면, 그중 새로 배우는 게 있는 세션은 1~2개 정도다. 나머지는 이런 것들이다.

- 짧은 질문 답변 (`이 함수 이름 뭐가 좋을까`)
- 단순 코드 수정 (`이 변수명만 바꿔줘`)
- 검색성 질의 (`A 와 B 차이 알려줘`)

이런 세션은 transcript를 LLM으로 분석해도 `confidence:high` entry가 나올 가능성이 거의 0이다. 본 추출 호출이 그대로 낭비된다.

이 가정이 맞다면 본 추출 전에 "이 세션은 분석할 가치가 있는가"를 싸게 판별하면 된다. 잘못 판별해 false negative가 나와도(남길 내용이 있는 세션을 놓쳐도) 손실은 크지 않다. 비슷한 함정이 다시 나오면 그때 잡으면 된다.

## 4단 게이트의 구조

```text
세션 끝
  └─ Stop hook → claude-distill analyze --quiet
     │
     ├─ [0. 재귀 가드]   CLAUDE_DISTILL_CHILD 환경변수 검사 (0 비용)
     ├─ [1. dedup]       같은 슬라이스 SHA1 해시 매칭 (0 비용)
     ├─ [2. 휴리스틱]    turn 수 / 도구 사용 / 에러 키워드 (0 비용)
     ├─ [3. Haiku 게이트] yes/no 1토큰 응답 (~$0.0001)
     │
     └─ 본 추출 (Sonnet/Opus) (~$0.10)
```

무료이거나 거의 무료인 단계를 먼저 통과해야 비싼 LLM 호출에 도달한다. 단계마다 통과율이 줄어들도록 설계했다.

## 단계 0. 재귀 가드 (필수 안전장치)

`distill`은 분석을 위해 `claude --print`를 자식 프로세스로 spawn한다. 그런데 자식 claude가 종료될 때도 Stop hook이 발동한다. 그대로 두면 무한 재귀에 빠진다.

환경변수 검사 한 줄로 해결했다.

```js
if (process.env.CLAUDE_DISTILL_CHILD) {
  process.exit(0);
}
```

자식을 spawn할 때 `CLAUDE_DISTILL_CHILD=1`을 넣는다. 자식 프로세스는 부모의 환경을 상속하므로 변수가 그대로 전달된다. 비용은 0이고, 무한 재귀를 막는다.

게이트라기보다는 안전장치지만, 이것을 가장 먼저 검사해야 다른 단계가 의미가 있다.

## 단계 1. Slice 단위 dedup (idempotency 보장)

Stop hook은 같은 transcript로 두 번 실행될 수 있다. 사용자가 강제 종료 후 재시작했거나, 다른 도구가 hook을 또 부르는 경우다. 같은 slice를 두 번 분석할 이유는 없다.

세션을 분석할 때 transcript의 마지막 user marker 이후 부분을 slice로 잡고, 그 slice의 SHA1 해시 12자를 `~/.claude/.distill/analyzed.json`에 기록한다.

```js
const sliceHash = sha1(slice).slice(0, 12);
const analyzed = JSON.parse(fs.readFileSync(analyzedPath));
if (analyzed.hashes.includes(sliceHash)) {
  process.exit(0);
}
```

transcript 내용은 저장하지 않고 해시 12자만 남긴다. 그래서 프라이버시 문제가 없고 디스크 부담도 0이다. 누적된 해시 기록이 10MB를 넘으면 오래된 것부터 잘라낸다.

비용은 0이고 idempotency가 보장된다. 덤으로 무한 재귀의 2차 방어선도 된다. 환경변수가 어떤 경로로 빠져도 dedup이 막는다.

## 단계 2. 휴리스틱 (가장 큰 이득)

효과가 가장 큰 단계다. LLM을 호출하지 않아 무료인데도 전체 세션의 약 70%를 거른다.

세 가지 신호를 본다.

**1. Turn 수 임계값**

```js
if (turnCount < MIN_TURNS) {  // 기본 5
  process.exit(0);
}
```

5 turn 이하의 짧은 세션에는 남길 내용이 거의 없다. 임계값은 dogfood로 맞췄다.

**2. 도구 사용 카운트**

assistant 라인에 tool_use가 0번이면 대개 단순 질의응답이다. 새로운 기술적 발견이 나올 가능성이 낮다.

```js
const toolUses = countToolUses(transcript);
if (toolUses === 0) {
  process.exit(0);
}
```

**3. 에러 키워드 매칭**

가장 가치 있는 내용은 에러를 만났을 때 나온다. transcript 본문에 에러 키워드(`Error`, `failed`, `undefined`, `cannot`, `traceback` 등)가 하나도 없으면 트러블슈팅이 없었던 세션일 가능성이 높다.

```js
const errorKeywords = /Error|failed|undefined|cannot|traceback|exception/i;
if (!errorKeywords.test(transcript)) {
  process.exit(0);
}
```

세 신호 중 하나라도 통과하지 못하면 바로 종료한다. 이 단계에서 비용 없이 70%가 걸러진다.

**false negative는 감수했다**

이 휴리스틱은 보수적이다. 도구 사용이 0인 토론 세션이나 에러 없이 설계를 정한 세션에서는 false negative가 생길 수 있다. 비용을 줄이는 쪽을 우선한 의도적인 트레이드오프다. 놓친 세션은 `claude-distill analyze --no-gate`로 직접 분석할 수 있게 escape hatch를 뒀다.

## 단계 3. Haiku 게이트 (선택)

휴리스틱을 통과한 세션 중에서도 분석할 만한 세션은 약 30~50%다. 그래서 Haiku에 1토큰 yes/no로 한 번 더 묻는다.

```js
const prompt = `
다음 transcript 에 confidence:high 로 분류할 만한 인사이트가 있는가?
yes 또는 no 한 단어로만 답하라.

--- transcript ---
${slice.slice(0, 2000)}
--- end ---
`;

const response = await haiku.complete({
  prompt,
  max_tokens: 1,
  stop: ['\n']
});

if (response.text.trim().toLowerCase() !== 'yes') {
  process.exit(0);
}
```

응답이 1토큰이라 호출당 비용은 약 $0.0001로 거의 0이다. Haiku는 빠르고(<1초) 정확도도 충분히 높다. `ANTHROPIC_API_KEY`가 설정된 사용자에게만 켜지는 선택 단계다(CLI fallback 사용자는 단계 2까지만 적용된다).

이 단계까지 통과하면 본 추출 호출에 도달한다.

## 본 추출 (Sonnet/Opus)

```text
prompt: ~85K chars (~20K tokens) input + ~2K tokens output
비용: Sonnet 기준 약 $0.10/세션
```

JSON 응답에서 `confidence:high` entry만 markdown에 append하고, `medium` / `low`는 버린다. 사용자가 손댈 일이 없도록 보수적으로 잡았다.

## 게이트별 통과율 (실측)

dogfood 7일 동안의 분포를 측정했다.

| 단계 | 통과율 | 누적 통과율 | 단계별 비용 |
|---|---|---|---|
| 0. 재귀 가드 | 99% | 99% | 0 |
| 1. dedup | 95% | 94% | 0 |
| 2. 휴리스틱 | 30% | 28% | 0 |
| 3. Haiku 게이트 | 35% | 10% | 약 $0.0001 |
| 본 추출 | 100% | 10% | 약 $0.10 |

전체 세션의 약 10%만 본 추출에 도달한다. 세션당 평균 비용은 다음과 같다.

```text
평균 = (90% × 0) + (10% × 0.10) = $0.01
```

사실상 $0에 가깝다. 한 달 150 세션 기준으로 $1.5다. 누구에게 추천해도 부담 없는 금액이 됐다.

## 다른 LLM 자동화에 옮길 수 있는 것

claude-distill에서 쓴 방식 중 다른 상황에도 쓸 만한 것을 정리했다.

**1. 대부분의 호출에는 남길 것이 없다고 가정한다.**

자동화 도구는 자주 트리거되고, 그 호출의 대부분은 의미가 없다. 로그 분석, 알림 시스템, 이상 탐지 같은 분야도 대체로 그렇다고 본다. 이 가정을 받아들이고 그 위에 게이트를 쌓았다.

**2. 비용이 낮은 게이트부터 놓는다.**

비용 0, 거의 0, 작은 비용, 본 호출 순서로 배치한다. 비싼 호출에 닿기 전에 최대한 거른다.

**3. 휴리스틱을 먼저, LLM을 나중에 둔다.**

무료 휴리스틱이 약 70%를 걸렀다. LLM 호출은 그 위에 보조로 얹었다. 순서를 반대로 하지 않는다.

**4. false negative를 받아들이고 escape hatch를 둔다.**

완벽한 분류기는 비싸다. 90%만 잡아도 충분하다는 트레이드오프를 받아들이고, 놓친 경우를 위해 수동 escape hatch(`--no-gate` 같은 옵션)를 뒀다.

**5. 데이터 대신 해시를 저장한다.**

dedup에는 transcript가 아니라 해시만 저장했다. 프라이버시 문제가 없고 디스크 부담도 0이며, 무한 재귀의 2차 방어선도 된다.

## 결론

claude-distill에서 가장 강하게 내세울 수 있는 숫자는 세션당 평균 비용이 거의 $0이라는 점이다. 이 숫자는 4단 게이트에서 나왔고, 4단 게이트는 대부분의 세션에 남길 내용이 없다는 가정을 받아들이면서 가능해졌다.

코드는 [github.com/parksubeom/claude-distill](https://github.com/parksubeom/claude-distill)에 모두 공개되어 있다. 50KB 미만이라 가볍게 검수할 수 있다.
