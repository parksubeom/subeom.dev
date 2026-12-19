---
slug: "claude-skills-panel-build-story"
title: "슬래시 커맨드 30개를 카드로 정리하는 VS Code 확장을 만들었다"
excerpt: "기억할 커맨드가 30개를 넘어서 Claude Code Skills Panel을 만들었다. 혼자 7일 동안 v0.20에서 v0.44.6까지 Open VSX에 33개 버전을 내며 4개 IDE, 4개 언어로 배포했다."
tags: ["VS Code Extension", "Claude Code", "Developer Tools", "JavaScript", "Vanilla JS", "i18n"]
category: "개발 도구 / VS Code 확장"
date: "2026-05-11"
---

## 커맨드가 30개를 넘었다

Claude Code는 모든 기능을 슬래시 커맨드로 실행한다. `/full-flow`, `/commit-prepare`, `/security-review` 같은 명령이 직접 작성한 SKILL, 설치한 플러그인, 마켓플레이스에서 받은 패키지에 흩어져 있다. 처음에는 5~6개 정도라 외울 만했다.

그런데 플러그인을 하나 설치할 때마다 커맨드도 함께 늘었다. 어느 순간 `~/.claude/` 안의 SKILL과 commands를 합치면 30개가 넘었다. "이번에 쓸 만한 게 뭐였더라" 하며 디렉토리를 뒤지는 시간이 계속 쌓였다.

같은 불편을 세 번째 겪었을 때, 자주 쓰는 커맨드를 한눈에 보고 클릭으로 실행하는 도구를 만들기로 했다.

## 7일 전의 MVP (v0.20.0)

첫 버전은 단순했다.

1. `~/.claude/skills/<name>/SKILL.md` 와 `~/.claude/commands/<name>.md` 를 재귀 스캔
2. 발견한 커맨드를 카드 그리드로 렌더링
3. 클릭하면 클립보드에 `/command-name` 복사

VS Code Extension API의 Webview(확장 안에서 HTML/CSS/JS로 화면을 그리는 작은 브라우저 창)만으로 충분했다. `extension.js` 파일 하나에 약 200줄이었다. 일주일 뒤 1,700줄이 될 줄은 그때 몰랐다.

## Auto 모드를 지웠다 (v0.39)

처음에는 카드를 클릭하면 클립보드 복사에서 그치지 않고 채팅창에 바로 입력까지 되게 하고 싶었다. macOS는 `osascript`, Windows는 `SendKeys`, Linux는 `xdotool`로 키 입력을 시뮬레이션할 수 있다.

세 OS 분기를 다 만들었다. 그런데 Claude Code의 채팅 입력창은 React 컴포넌트였다. 시스템 레벨 키 입력은 React의 controlled input에서 종종 무시되거나 중간에 잘렸다. 어떤 환경에서는 되고 어떤 환경에서는 안 됐다.

3일 동안 디버깅한 뒤, 잘 안 되는 기능보다 잘 되는 기능을 남기기로 했다. v0.39에서 Auto 모드를 삭제하고 두 가지로 좁혔다.

- `▶ Paste`: 클립보드 복사 후 활성 입력창에 자동 붙여넣기 (이 방식은 문제없이 동작했다)
- `▶💬 Term`: 활성 터미널로 직접 전송. 터미널에서는 키 입력이 항상 작동한다.

## `window.confirm()`이 조용히 막혔다 (v0.40.0)

설정 import 기능을 만들 때였다. 사용자가 잘못된 JSON을 붙여넣을 수 있으니 "정말 덮어쓸까요?" 확인 모달이 필요했다. 일반 웹이라면 `window.confirm()` 한 줄로 끝나는 일이다.

VS Code와 Cursor의 Webview는 `window.confirm()`을 에러 없이 차단한다. 함수를 호출하면 `false`가 반환되는 것처럼 동작한다. 그래서 Reincarnate(전체 초기화), 그룹 삭제, 설정 import처럼 확인 단계가 필요한 세 흐름이 모두 아무 반응 없이 실패하고 있었다.

방법은 자체 픽셀 confirm 모달을 만드는 것뿐이었다. z-index를 다른 모달보다 높게 두고 키보드(Enter/Esc)도 처리했다. 그 뒤로 확인 단계가 있는 흐름이 모두 정상으로 돌아왔다. Webview를 일반 브라우저와 다르게 봐야 한다는 걸 이때 처음 알았다.

## JSONL의 `promptId`가 항상 null이었다 (v0.44.5)

토큰 사용량 추적 기능을 넣으면서 가장 큰 함정을 만났다.

Claude Code는 모든 세션 transcript를 `~/.claude/projects/*.jsonl`에 append-only 형식으로 저장한다. 각 라인은 user / assistant 메시지이고, assistant 라인의 `message.usage` 필드에 토큰 사용량이 들어 있다. 사용자 메시지에는 `<command-name>` 마커가 있다. 둘을 매칭하면 슬래시 커맨드별 토큰 사용량을 알 수 있다고 봤다.

처음 설계는 `promptId` 매칭이었다. user 라인과 assistant 라인 모두 `promptId`가 있으니 그걸로 묶으면 된다고 가정했다. 코드를 다 짜고 실행했더니 카드 라벨이 전부 비어 있었다.

디버그 로그를 찍어 봤다.

```text
user <command-name> markers: 7
assistant w/ usage: 1042
matching promptIds: 0
```

마커 7개, assistant 응답 1042개에 매칭은 0건이었다. assistant 라인의 `promptId`가 항상 `null`이었다.

다행히 JSONL의 모든 라인에는 `uuid`와 `parentUuid`가 있어서, 응답이 어느 메시지에 대한 것인지 트리 구조로 따라갈 수 있다. `promptId` 인덱스를 버리고 Map 두 개로 바꿨다.

```js
const uuidToCmd = new Map();        // user 라인의 <command-name> 마커
const uuidToParent = new Map();     // 모든 라인의 부모 uuid
```

assistant 라인을 만나면 `parentUuid`부터 부모 체인을 최대 100홉까지 거슬러 올라가, 가장 가까운 command 마커에 사용량을 귀속시킨다. 첫 시도에서 단일 세션 `/full-flow`의 누적 토큰이 203M으로 잡혔다. 통계는 제대로 모였다.

## 누적 토큰이 답하지 못한 질문 (v0.44.6)

기능은 동작했지만 사용자 입장에서 보니 라벨이 이상했다.

```text
/full-flow         203M tokens
/commit-prepare     45M tokens
/security-review    12M tokens
```

사용자가 알고 싶은 건 "`/full-flow`가 무겁다"가 아니라 "어떤 스킬이 한 번 부를 때 가장 비싼가"였다. 많이 부른 스킬이 누적으로 무거워 보일 뿐이었다.

회당 평균(`총합 ÷ 호출 횟수`)으로 메트릭을 다시 정의했다.

```text
/full-flow         22.6M tok/run   (호출 9회)
/commit-prepare     1.2M tok/run   (호출 38회)
/security-review    3.0M tok/run   (호출 4회)
```

데이터와 코드는 같은데 카드에서 읽히는 내용은 완전히 달라졌다. 이번 프로젝트에서 가장 크게 배운 점은 메트릭의 정의가 기능보다 중요할 수 있다는 것이다. 정렬, 주간 리포트, 툴팁도 모두 같은 메트릭으로 맞췄다.

## 보안 다층 방어

자체 보안 리뷰에서 찾은 공격 표면 세 곳을 외부에 노출하기 전에 패치했다.

**Prototype pollution**: webview 메시지의 `msg.name`을 동적 키로 쓰던 `saveConfig`가 문제였다. `__proto__` / `constructor` / `prototype`을 거부하는 `DANGEROUS_KEYS` 가드를 추가하고, 설정을 import할 때는 이 키들을 재귀로 제거한다.

**HTML escape**: 서드파티 마켓플레이스 카탈로그의 모든 필드(`name`, `description`, `category` 등)를 webview에 넣기 전에 `& < > " '`를 모두 escape한다.

**Path traversal**: `resolveIconPath`는 `ICONS_DIR` 경계를 벗어나는 절대 경로나 `../` 시도를 모두 `null`로 막는다.

세 가지 모두 같은 원칙에서 나왔다. Webview는 외부 코드 실행 환경이므로, 안으로 들어오는 경계 데이터는 모두 검증한다.

## Buddy Yard 픽셀 게이미피케이션

만드는 재미도 챙기고 싶었다. 슬래시 커맨드 사용 패턴을 분석하면 사용자가 "어떤 스타일의 개발자"인지 분류할 수 있겠다고 생각했다.

`/refactor`를 많이 쓰면 정밀한 검사(Inspector)
`/debug`가 많으면 추적의 닌자(Tracker)
`/full-flow`가 많으면 통섭의 마법사(Architect)

이런 식으로 RPG 클래스 10개를 만들었다. 레벨은 LV.1 견습부터 LV.5 전설까지 5단계다. Claude가 작업하는 동안에는 사이드 스크롤러 식 몬스터 배틀이 나오고, 작업이 끝나면 8-bit 차임이 울린다.

10개 클래스의 공격 모션은 `ATTACK_EFFECTS` 맵 하나와 키프레임 3개(`projectile` / `melee` / `aura`)로 추상화했다. 발사체 궤적은 CSS Custom Properties(`--dx`, `--dy`)로 계산하므로, 새 클래스의 공격은 코드 한 줄을 추가해 정의할 수 있다.

## 7일 타임라인

- 2026-05-03: v0.20.0 MVP (약 200줄)
- 2026-05-10: v0.44.6 (약 1,700줄, Open VSX 33개 버전)
- 하루 평균 6건의 의미 있는 변경
- 4개 IDE × 2개 마켓플레이스 배포 (VS Code · Cursor · Windsurf · VSCodium / VS Code Marketplace · OpenVSX)
- 4개 언어(en / ko / ja / zh) i18n 220+ 키, 키 파리티 검증 스크립트로 회귀 방지

이 속도가 나온 건 Claude Code로 이 확장을 만들었기 때문이다. 기획, 구현, 테스트, 문서, 배포 사이클을 혼자 돌렸다. Claude Code용 도구를 Claude Code로 만드는 구조에서 가장 많이 배웠다.

`vX.Y.Z` 태그를 푸시하면 GitHub Actions가 `vsce package`를 실행하고, Marketplace와 OpenVSX에 병렬로 배포한 뒤 GitHub Release에 `.vsix`를 첨부한다. 수동 작업은 0이다.

## 다운로드와 평점

배포 직후 반응은 다음과 같다.

- 확장 누적 19,135 다운로드 (글 작성 시점, Open VSX 17,169 + VS Code Marketplace 1,966)
- 평점 5.0/5.0 (리뷰는 1건)
- 243+ 플러그인을 검색할 수 있는 통합 마켓플레이스 브라우저 기능에 대한 긍정 피드백

두 마켓플레이스(Open VSX · VS Code Marketplace)가 다운로드를 각각 따로 세기 때문에, 위 수치는 양쪽을 합산한 값이다. 첫 주 결과로는 만족스럽다.

## 회고

만들기 전에는 기능이 곧 가치라고 막연히 생각했다. 만들고 나서 남은 생각은 이렇다.

- 누적 토큰을 회당 평균으로 바꾸자 같은 데이터가 전혀 다르게 읽혔다. 기능을 더하는 것보다 메트릭의 정의를 바꾸는 쪽이 더 큰 차이를 만들었다.
- 3일을 디버깅한 Auto 모드를 지웠다. 기능을 빼는 결정이 가장 어려웠고, 가장 옳았다.
- Webview의 제약은 하나씩 우회하지 말고 일관된 원칙으로 묶어야 한다. confirm 차단, CSP, 메시지 패싱 보안, prototype pollution 가드, HTML escape, path traversal 모두 한 줄짜리 원칙 하나에서 나왔다.

레포는 [github.com/parksubeom/claude-skills-panel](https://github.com/parksubeom/claude-skills-panel)에 있다. VS Code / Cursor / Windsurf의 확장 마켓에서 "Claude Code Skills Panel"을 검색하면 설치할 수 있다.
