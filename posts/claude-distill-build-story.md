---
slug: "claude-distill-build-story"
title: "세션 노하우를 자동으로 쌓는 CLI claude-distill을 만들었다"
excerpt: "세션이 끝나면 사라지는 결정, 실패, 노하우를 Stop hook으로 markdown에 쌓는 글로벌 CLI다. 4단 게이트로 비용을 약 10배 줄였고, 첫 배포 3일 만에 주간 233 다운로드가 나왔다."
tags: ["Claude Code", "npm CLI", "Anthropic API", "Hooks", "Meta Tooling", "i18n"]
category: "개발 도구 / Claude Code"
date: "2026-05-11"
---

## 같은 설명을 또 하고 있었다

Claude Code로 일하다 보면 같은 함정을 매번 다시 가르치게 된다.

- "`Cursor` 빌트인 Claude는 PATH에 `claude` 바이너리가 안 보이니까 API 키를 써."
- "`promptId`는 항상 `null`이라 `uuid` 체인으로 매칭해야 해."
- "`ffmpeg cropdetect`는 어두운 padding에서 `limit`을 32 이상으로 줘야 해."

세션이 끝나면 이런 설명은 transcript(그 세션의 대화 기록 전체)와 함께 사라진다. 다음 세션의 Claude는 어제의 Claude가 아니다. 매일 새로 출근하는 알바생과 같다. 어제 가르친 요령을 오늘 또 설명하는 일이 세 번째 반복됐을 때 해결하기로 했다.

`CLAUDE.md`를 매번 갱신하면 된다는 말도 맞다. 하지만 나는 실제로 하지 않았다. 한 줄 추가하려고 에디터를 열고 카테고리를 고민하다 보면 작업 흐름이 끊긴다. 그래서 갱신하는 빈도는 거의 0에 가까웠다.

손으로는 하지 않게 되는 일이니 자동화하는 편이 맞다고 봤다.

## 인수인계 노트를 자동으로 쓴다

markdown 파일을 세 종류로 나눴다.

| 파일 | 역할 | 작성 |
|---|---|---|
| `CLAUDE.md` | 법률(변하지 않는 보편 규칙) | 사람이 직접 |
| `knowledge.md` | 판례("이 상황엔 이렇게 했다") | 자동 누적 |
| `gotchas.md` | 사고 보고서("같은 실수 반복 금지") | 자동 누적 |

법률은 잘 변하지 않으니 사람이 쓴다. 판례와 사고 보고서는 매일 쌓이는 기록이라 자동화할 수 있다.

한 번 설치하면 세션이 끝날 때마다 transcript를 분석해 markdown에 append한다. 다음 세션이 시작되면 `CLAUDE.md`의 `@reference`로 이 파일이 자동으로 inject된다. 사용자가 할 일은 처음에 `claude-distill init`을 한 번 실행하는 것뿐이다.

## Stop hook으로 자동 실행

Claude Code는 `~/.claude/settings.json`에 hook을 등록할 수 있다. 그중 `Stop` hook은 세션이 끝나기 직전에 자동으로 실행된다. 이 hook을 찾으면서 구조가 정해졌다.

```json
{
  "hooks": {
    "Stop": [
      { "command": "claude-distill analyze --quiet" }
    ]
  }
}
```

사용자는 명령을 따로 칠 필요가 없다. 평소처럼 대화하다 세션을 끝내면 transcript가 자동으로 분석되고, 남길 만한 entry가 markdown에 추가된다. 사용자 손이 전혀 가지 않는 조건은 이것으로 갖춰졌다.

남은 문제는 비용이었다.

## 문제 1. 세션마다 LLM을 호출하면 비싸다

Stop hook은 turn마다가 아니라 세션마다 실행된다. 하루 평균 5~10 세션을 쓴다고 치고 모든 세션을 Sonnet으로 분석하면 세션당 약 $0.10, 한 달이면 $15~30이 든다. 혼자 쓰기에도 부담이고 남에게 추천하기는 더 부담스러운 금액이었다.

그래서 "대부분의 세션에는 남길 내용이 없다"는 가정을 세웠다. 짧은 질의응답, 코드 한 줄 수정, 단순 검색 같은 세션은 transcript를 분석해도 confidence:high entry가 나올 가능성이 거의 0이다. 이런 세션을 본 추출 호출 전에 걸러내면 비용을 크게 줄일 수 있다.

4단 게이트를 설계했다.

```text
세션 끝
  └─ Stop hook → `claude-distill analyze --quiet`
     ├─ [재귀 가드] 자식 claude 세션이면 즉시 종료
     ├─ [중복 방지] 같은 슬라이스 이미 분석됐으면 종료
     ├─ [게이트 1: 휴리스틱] 짧은 세션 / 도구 사용 0 / 에러 키워드 0 → 종료
     ├─ [게이트 2: Haiku] (API key 있을 때) yes/no 1토큰 응답, no면 종료
     ├─ 마지막 user marker 이후 turn slice (~120 turns / ~85K chars)
     ├─ Sonnet/Opus 로 analyzer prompt 전달, JSON 응답 파싱
     ├─ confidence:high entry → ~/.claude/knowledge.md / gotchas.md append
     └─ medium / low → drop
```

게이트 1은 휴리스틱이라 비용이 들지 않고, 게이트 2는 1토큰 응답이라 거의 들지 않는다. 이렇게 거르자 본 추출 호출이 약 10배 줄었다. 세션당 평균 비용은 $0 가까이로 떨어졌고, 게이트를 통과한 의미 있는 세션에만 약 $0.10이 든다.

## 문제 2. 무한 재귀

처음 배포한 직후 내 머신이 멈췄다. CPU는 100%였고 claude 프로세스가 수십 개 떠 있었다. 디버깅해 보니 원인은 분명했다.

- distill이 분석을 위해 `claude --print`를 spawn한다
- spawn된 자식 claude가 작업을 끝내고 종료한다
- 자식 claude가 종료될 때도 Stop hook이 발동한다
- Stop hook이 다시 distill을 호출한다
- distill이 또 자식 claude를 spawn한다
- 이 과정이 끝없이 반복된다

해결은 단순했지만 두 겹으로 막아야 했다.

**1차 방어: 환경변수**

distill은 자식을 spawn할 때 `CLAUDE_DISTILL_CHILD=1` 환경변수를 넣는다. 모든 distill 실행은 첫 단계에서 이 변수를 검사하고, 값이 있으면 바로 종료한다. 자식 프로세스는 부모의 환경을 상속하므로 변수가 그대로 전달된다.

**2차 방어: dedup hash**

분석한 transcript slice를 SHA1 12자로 해싱해 `~/.claude/.distill/analyzed.json`에 기록한다. transcript 내용은 저장하지 않고 해시만 남긴다. Stop hook이 어떤 이유로든 같은 슬라이스를 다시 분석하려 하면 해시가 일치해 바로 종료한다. 내용을 남기지 않으니 프라이버시도 지켜진다.

가드 하나는 언제든 깨질 수 있다. 환경변수가 어떤 경로로 빠지거나 dedup 해시가 충돌해도 다른 쪽이 막는다.

## 문제 3. `promptId`로 매칭이 안 됐다

Claude Code JSONL transcript를 다루는 도구는 대부분 처음에 `promptId`로 매칭하려 한다. user 라인과 assistant 라인에 모두 `promptId`가 있으니 자연스러운 키처럼 보인다.

그런데 assistant 라인의 `promptId`는 항상 `null`이다. 디버그 출력을 처음 보고 알았다.

```text
user <command-name> markers: 7
assistant w/ usage: 1042
matching promptIds: 0
```

dataset의 약 3%만 promptId가 채워져 있고 나머지 97%는 null이라 매칭 신호로 쓸 수 없다. 다행히 모든 라인에 `uuid`와 `parentUuid`가 있어서, 부모 체인을 거슬러 올라가면 가장 가까운 user marker를 찾을 수 있다. 이 방식이 사실상 표준 패턴이 됐다.

(이 발견은 자체적으로 `gotchas.md`의 첫 번째 entry가 됐다.)

## i18n 자동화

다국어 지원에는 흔한 함정이 두 가지 있다.

1. 사용자에게 언어 설정을 요구한다 (설정 마찰)
2. 기술 식별자(enum)까지 번역해서 파이프라인이 깨진다

둘 다 이렇게 피했다.

**언어 자동 감지.** transcript의 turn에서 한글 음절 비율이 5%를 넘으면 `ko`, 아니면 `en`으로 정한다. 임계값은 dogfood로 맞췄다. 한국어로 코딩한 세션에는 한국어 entry가, 영어 세션에는 영어 entry가 쌓인다. 사용자가 설정할 것은 없다.

**기술 식별자와 자연어 분리.** 카테고리 enum(`api_quirk`, `trade_off_decision` 등 11개)은 영어 머신 키로 고정했다. 자연어 필드(헤더 `상황 / 함정 / 근거`, entry 본문)만 ko/en으로 나눈다. 그래서 파이프라인은 깨지지 않고, 한국어 사용자는 entry를 한국어로 읽는다.

언어는 다음 5단계 순서로 정한다.

1. `claude-distill analyze --lang=ko|en` (명시 인자)
2. `CLAUDE_DISTILL_LANG=ko|en` 환경변수
3. transcript 자동 감지 (기본)
4. `process.env.LANG` (예: `ko_KR.UTF-8`이면 `ko`)
5. fallback: `en`

대부분의 사용자는 3번 자동 감지로 충분하다.

## 첫 dogfood 결과

한 주 정도 직접 써 본 결과를 거르지 않고 공개했다. 그게 도구를 믿게 하는 가장 빠른 방법이라고 봤다. README에 실제로 쌓인 entry 6건을 그대로 넣었다.

```text
⚠️  npm link 가 macOS 기본 prefix 에서 sudo 없이 실패, 절대경로로 우회
⚠️  Claude Code JSONL 의 promptId 가 항상 null, uuid + parentUuid 체인 사용
⚠️  Cursor 빌트인 Claude 는 PATH 에 `claude` 바이너리를 노출 안 함
🧠  ffmpeg cropdetect 의 limit 은 어두운 padding 에서 ≥32 필요
🧠  Transcript 를 마지막 user marker 부터 slice 하면 분석 prompt ~80% 감소
🧠  CSP `connect-src 'none'` 이 webview 의 외부 fetch 를 이중 차단
```

각 entry는 `Symptom → Trap → Cause → Workaround` 4단으로 자동 정리되어, 다음 세션의 Claude가 그대로 읽고 참조할 수 있다. 분석기 prompt를 보수적으로 잡아서 자명한 사실, 프로젝트 내부 trivia, 검증되지 않은 추측은 뺀다.

## 일부러 뺀 것들

**별도 서버 없음.** distill 운영자인 나에게도 transcript가 가지 않는다. 사용자 머신에서 Anthropic API로 바로 요청한다. 운영 비용은 0이다.

**UI 없음.** 결과는 plain markdown 파일 두 개다. 마음에 안 드는 entry는 그 줄을 지우면 된다. 락인이 없고 따로 익힐 것도 없다.

**의존성 0개.** Node 18+의 빌트인 fetch만 쓴다. 코드는 50KB 미만이라 [GitHub](https://github.com/parksubeom/claude-distill)에서 그대로 검수할 수 있다. npm 패키지 unpacked 크기는 61KB, 파일은 13개다.

이 세 가지가 README의 "왜 부담 없는가" 섹션이 됐다.

## 첫 주 233 다운로드

- v0.4.1 npm 정식 배포 ([npmjs.com/package/claude-distill](https://www.npmjs.com/package/claude-distill))
- 첫 배포 후 3일 만에 주간 233 다운로드
- 의존성 0개, 61KB, 본인 머신에서 실행
- 4단 게이트로 세션당 평균 비용은 거의 $0
- ko/en i18n 자동 분기

마케팅은 README를 한 번 다듬은 게 전부였다. 233이 큰 숫자는 아니지만, 첫 주를 보낸 메타 도구로는 기대보다 큰 반응이라고 본다.

## 회고

가장 크게 배운 것은 사용자 손이 가지 않는 도구를 만들려면 게이트가 꼭 있어야 한다는 점이다. 매 turn 반환되는 Stop hook 환경에서는 비용을 자르는 장치가 가장 중요한 기능이다. 휴리스틱과 1토큰 LLM yes/no, 두 단계만으로 90%를 걸러 낸 구조가 가장 만족스럽다.

실제로 해야 했던 일은 기능 자체보다 그 기능이 만드는 비용 모델을 설계하는 쪽이었다.

두 번째로, 메타 도구에서는 무한 재귀가 흔한 함정이다. 환경변수와 dedup 해시로 두 겹을 막은 구조는 비슷한 도구를 만들 때 다시 쓸 수 있을 것 같다.

세 번째는 i18n이다. enum 키는 영어로 고정하고 문장만 언어별로 나눴다. 이 구분은 데이터 모델을 설계할 때 정해야 하고, 후처리로는 할 수 없다.

마지막으로, claude-distill은 Claude Code로 만들었다. 그 과정에서 부딪힌 문제(`promptId`가 null이라는 점 등)가 그대로 README의 첫 번째 dogfood entry가 됐다.

설치는 한 줄이다.

```bash
npm install -g claude-distill && claude-distill init
```
