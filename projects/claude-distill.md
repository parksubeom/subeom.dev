---
title: "claude-distill"
description: "Claude Code 세션이 끝나면 대화에서 배운 것과 실수를 추려 파일로 쌓고, 다음 세션이 그 파일을 읽고 시작하게 하는 Stop hook 기반 npm CLI입니다. 모델 호출 앞에 무료 필터를 둬 세션당 비용을 $0.01로 낮췄습니다."
category: "Developer Tools"
kind: personal
parent: ai-tools
status: "active"
tech_stack:
  - Node.js
  - Anthropic API
  - Claude Code Hooks
  - npm CLI
  - Markdown
github_url: "https://github.com/parksubeom/claude-distill"
demo_url: "https://www.npmjs.com/package/claude-distill"
thumbnail_url: "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-distill/npm-logo.png"
images:
  - "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-distill/npm-logo.png"
featured: true
order: 2
start_date: "2026-05-03"
end_date: null

detailInfo:
  overview: |
    Claude Code는 매일 새로 출근하는 알바생과 비슷합니다. 세션이 새로 열리면 앞에서 알려 준 요령을 기억하지 못해, 어제 가르친 것을 오늘 다시 설명해야 합니다. `claude-distill`은 세션에서 배운 것을 인수인계 노트에 자동으로 적어 두는 도구입니다. 다음 세션의 Claude는 시작하자마자 이 노트를 읽으므로, 같은 설명을 두 번 하지 않아도 됩니다.

    Stop hook과 LLM 자동 추출로 세션마다 결정, 실패, 환경 quirk를 markdown에 쌓고, `CLAUDE.md`의 `@reference`로 다음 세션 system prompt에 자동으로 넣습니다. 사용자가 할 일은 처음에 `claude-distill init`을 한 번 실행하는 것뿐입니다.
  period: "2026-05-03 ~ 진행 중 (npm v0.4.1 · 의존성 0 · 61KB)"
  team: "1인 개발"
  role: "전체 기획 · 설계 · 구현 · npm 배포 · 문서화"
  techStack:
    - Node.js 18+
    - Anthropic API (Claude Haiku / Sonnet / Opus)
    - Claude Code Hooks (Stop hook)
    - npm CLI
    - Markdown
    - Mermaid
  sections:
    - title: "설치 전과 설치 후"
      content: |
        ```
        설치 전:
          1번째 대화  →  주의할 점 발견   →  "Claude야, 이거 주의해"
          2번째 대화  →  같은 주의할 점   →  "Claude야, 이거 주의해"      (또?)
          3번째 대화  →  같은 주의할 점   →  "Claude야, 이거 주의해"      (세 번째…)

                                               └─ 대화마다 기억 리셋, 매번 반복

        설치 후 (claude-distill init 한 번):
          1번째 대화  →  주의할 점 발견  →  자동으로 인수인계 노트에 기록
          2번째 대화  →  Claude가 이미 알고 시작 ✓  (출근하자마자 노트 읽음)
          3번째 대화  →  Claude가 이미 알고 시작 ✓

                                               └─ 한 번 기록하면 이후 대화가 모두 공유
        ```

        ### 동작 흐름

        ```
        Claude와 대화
                ▼
          [대화 끝] → 자동 분석 시작
                ▼
          쓸 만한 배움이 있나?
            │
            ├─ 없음 → 조용히 종료, 비용 0원
            │
            └─ 있음 → AI가 필요한 내용만 추출
                       ▼
                   인수인계 노트에 추가
                   (판례 / 사고 기록)
                       ▼
              다음 대화 시작 시 자동 inject
                       ▼
              다음 대화는 "이미 아는 상태"로 시작
        ```
    - title: "데이터 모델 (markdown 파일 3개의 역할)"
      content: |
        | 파일 | 역할 | 작성 |
        |---|---|---|
        | `CLAUDE.md` | 법률 (변하지 않는 보편 규칙) | 사람이 직접 |
        | `knowledge.md` | 판례 ("이 상황엔 이렇게 했다") | 자동 누적 |
        | `gotchas.md` | 사고 보고서 ("같은 실수 반복 금지") | 자동 누적 |

        법률은 사람이 쓰지만, 판례와 사고 보고서는 매일 쌓이는 기록이니 자동으로 적을 수 있다고 보고 시작했습니다.

        ```
           ┌──────────────────────────────────────────┐
           │  ~/.claude/CLAUDE.md  (법률, 사람이 작성) │
           │                                          │
           │    @~/.claude/knowledge.md  ─────────────┤
           │    @~/.claude/gotchas.md    ─────────────┤
           └──────────────────┬───────────────────────┘
                              │ Claude가 매 대화 시작 시
                              │ 자동으로 위 파일들을 읽음
                              ▼
              ┌─────────────────────────────┐
              │  knowledge.md  (판례)       │ ← claude-distill이
              │  gotchas.md    (사고 보고서)│   대화 끝마다 자동 추가
              └─────────────────────────────┘
        ```

        `claude-distill init`이 위 그림의 `@reference` 두 줄을 `CLAUDE.md`에 등록합니다. 그 뒤로는 대화가 끝날 때마다 distill이 노트에 내용을 더하고, 다음 대화를 시작할 때 Claude가 이 노트를 읽습니다.
    - title: "자동으로 쌓이는 내용 (실제 dogfood entry)"
      content: |
        세션 한 번을 마치자 아래 entry들이 추출되어 `~/.claude/gotchas.md`와 `knowledge.md`에 추가됐습니다. 실제 결과이고, 대시와 어림값 기호(~)만 이 사이트 표기에 맞춰 바꿨습니다.

        ```
        ⚠️  npm link가 macOS 기본 prefix에서 sudo 없이 실패. 절대경로로 우회
        ⚠️  Claude Code JSONL의 promptId가 항상 null. uuid + parentUuid 체인 사용
        ⚠️  Cursor 빌트인 Claude는 PATH에 `claude` 바이너리를 노출 안 함
        🧠  ffmpeg cropdetect의 limit은 어두운 padding에서 ≥32 필요
        🧠  Transcript를 마지막 user marker부터 slice하면 분석 prompt 약 80% 감소
        🧠  CSP `connect-src 'none'`이 webview의 외부 fetch를 이중 차단
        ```

        각 entry는 `Symptom → Trap → Cause → Workaround` 4단으로 정리되어, 다음 세션의 Claude가 그대로 읽고 참조할 수 있습니다. 분석기 prompt가 보수적이어서 자명한 사실, 프로젝트 내부 trivia, 검증되지 않은 추측은 제외됩니다.
    - title: "카테고리 (11개 enum)"
      content: |
        분석기는 entry마다 아래 11개 카테고리 중 하나를 붙입니다.

        **판례 (knowledge.md)**
        - `trade_off_decision` (트레이드오프 결정)
        - `environment_quirk` (환경 특이점)
        - `scale_transition` (규모 전환점)
        - `tooling_insight` (도구 관련 발견)
        - `performance_insight` (성능 관련 발견)

        **사고 (gotchas.md)**
        - `api_quirk` (API 함정)
        - `type_shape` (타입 모양)
        - `concurrency_race` (동시성 레이스)
        - `build_deploy` (빌드/배포 함정)
        - `privacy_security` (프라이버시/보안)
        - `ux_regression` (UX 회귀)

        > 카테고리 키는 머신 식별자라 영어 enum 그대로 두고, 자연어 본문만 ko/en으로 나눠 씁니다.
    - title: "내부 파이프라인 (4단 게이트)"
      content: |
        ```
        세션 끝
          └─ Stop hook이 `claude-distill analyze --quiet` 자동 실행
             ├─ [재귀 가드] 자식 claude 세션이면 즉시 종료 (CLAUDE_DISTILL_CHILD)
             ├─ [중복 방지] 같은 슬라이스 이미 분석됐으면 종료 (SHA1 12자)
             ├─ [게이트 1: 휴리스틱] 짧은 세션 / 도구 사용 0 / 에러 키워드 0 → 종료
             ├─ [게이트 2: Haiku] (API key 있을 때) yes/no 1토큰 응답, no면 종료
             ├─ 마지막 user marker 이후 turn slice (약 120 turns / 약 85K chars)
             ├─ Sonnet/Opus로 analyzer prompt 전달, JSON 응답 파싱
             ├─ confidence:high entry → ~/.claude/knowledge.md / gotchas.md 즉시 append
             └─ medium / low → drop (사용자 손 안 가게)

        다음 세션 시작
          └─ CLAUDE.md의 @reference로 누적된 markdown이 system prompt에 inject
             └─ Claude가 참조해 같은 함정에 다시 빠지지 않음
        ```

        두 게이트는 '대부분의 세션에는 남길 내용이 없다'는 가정에서 나왔고, 본 추출 호출을 약 10배 줄입니다. 게이트에서 걸러진 세션은 dedup에 기록되어, 같은 슬라이스로 다시 호출되면 바로 종료합니다.
    - title: "설치와 사용법"
      content: |
        ```bash
        npm install -g claude-distill
        claude-distill init
        ```

        분석에 쓸 LLM 호출 경로가 아래 둘 중 하나 필요합니다.

        **옵션 A. Claude Code CLI 사용자**
        ```bash
        npm install -g @anthropic-ai/claude-code
        # 끝. distill이 자동으로 `claude --print` 호출
        ```

        **옵션 B. Cursor / VS Code Claude 익스텐션 사용자**
        빌트인 Claude는 PATH에 노출되지 않으므로 API key를 씁니다.
        ```bash
        # https://console.anthropic.com/ 에서 API key 발급 후
        echo 'export ANTHROPIC_API_KEY=sk-ant-...' >> ~/.zshrc
        source ~/.zshrc
        ```

        ### CLI 명령 (3개)

        | 명령 | 용도 | 빈도 |
        |---|---|---|
        | `claude-distill init` | hook + CLAUDE.md reference 등록 | 한 번 |
        | `claude-distill where` | path / 존재 여부 확인 (디버깅) | 가끔 |
        | `claude-distill analyze` | 수동 분석 | 거의 안 씀 (hook이 자동 실행) |

        `init`은 아래 두 가지를 idempotent하게 등록합니다.
        1. `~/.claude/settings.json`의 Stop hook (세션마다 분석을 자동 호출)
        2. `~/.claude/CLAUDE.md` 끝의 `@knowledge.md` / `@gotchas.md` 참조

        이후에는 따로 손댈 것이 없습니다.
    - title: "i18n (한국어/영어 자동 분기)"
      content: |
        `knowledge.md`와 `gotchas.md`는 한국어 또는 영어로 쌓입니다. 헤더, 필드 라벨(`상황` / `함정` / `근거` …, 영어는 `Context` / `Trap` / `Basis` …), entry 본문이 모두 그 언어로 작성됩니다.

        **언어 결정 우선순위 (5단계 폴백)**
        1. `claude-distill analyze --lang=ko|en` (명시)
        2. `CLAUDE_DISTILL_LANG=ko|en` 환경변수
        3. transcript 자동 감지 (기본값). 한글 음절 비율이 5%를 넘으면 `ko`, 아니면 `en`
        4. `process.env.LANG` (예: `ko_KR.UTF-8`이면 `ko`)
        5. fallback: `en`

        대부분 사용자는 3번 자동 감지로 충분합니다. 별도 설정 없이 한국어 코딩 세션은 한국어로, 영어 세션은 영어로 쌓입니다.
    - title: "기술 과제와 해결"
      content: |
        **1. Stop hook 무한 재귀 차단**
        distill이 spawn한 자식 claude의 Stop hook이 다시 distill을 부르면 무한 루프가 됩니다. 자식 프로세스에 `CLAUDE_DISTILL_CHILD` 환경변수를 넣어, 자식에서는 바로 종료하게 했습니다. 가드 하나는 언제든 깨질 수 있어 dedup hash를 더해 두 겹으로 막았습니다.

        **2. LLM 호출 비용 90% 절감**
        '대부분의 세션에는 남길 내용이 없다'는 가정으로 휴리스틱(턴 수, 도구 사용, 에러 키워드)과 Haiku 1토큰 yes/no, 두 단계 게이트를 두었습니다. 7일 실측에서 모델 분석까지 간 세션은 10%, 세션당 평균 비용은 $0.01이었습니다. 게이트를 통과한 세션에서만 약 $0.10이 듭니다.

        **3. Slice 단위 dedup (프라이버시와 성능)**
        같은 turn 묶음을 SHA1 12자로 해싱해 `~/.claude/.distill/analyzed.json`에 기록합니다. transcript 내용은 저장하지 않아 프라이버시를 지킵니다. Stop hook이 turn마다 다시 불려도 같은 묶음을 다시 분석하지 않습니다.

        **4. i18n 자동화 (식별자와 자연어 분리)**
        한글 음절 비율의 임계값으로 transcript 언어를 감지합니다. 카테고리 enum은 영어 키로 고정하고 자연어 필드(헤더, 본문)만 ko/en으로 나눠, 파이프라인 안정성은 지키면서 한국어 사용자의 진입장벽을 없앴습니다.

        **5. CLAUDE_DISTILL_CHILD 환경변수 패턴**
        Hook 기반 메타 도구는 자기 자신을 다시 호출할 위험이 늘 있습니다. 자식 프로세스 환경에 명시적인 플래그를 넣고, 플래그가 있으면 자식이 바로 종료하게 했습니다. 이 방식을 메타 도구를 설계할 때 쓰는 일반 패턴으로 정립했습니다.
    - title: "프라이버시와 보안"
      content: |
        - 별도 서버가 없습니다. 사용자 머신이 Anthropic API와 직접 통신하므로 distill 운영자에게도 transcript가 가지 않습니다.
        - API key를 저장하지 않습니다. distill은 key를 파일에 쓰지 않고, `~/.zshrc` 등에 둔 환경변수만 읽습니다.
        - 권한 범위가 최소입니다. transcript는 읽기만 하고, 결과 markdown 파일 2개에만 append하며, 코드와 repo는 건드리지 않습니다.
        - 남는 것은 hash뿐입니다. `~/.claude/.distill/analyzed.json`에는 SHA 12자만 저장하고 transcript 내용은 남기지 않습니다.
        - 결과는 plain markdown입니다. 마음에 들지 않는 entry는 줄째로 지우면 다음부터 inject되지 않습니다.
        - 완전히 끄려면 `~/.claude/settings.json`의 `hooks.Stop` 항목을 지우거나 `npm uninstall -g`를 실행합니다.
        - MIT License입니다. 50KB 미만 코드를 [GitHub](https://github.com/parksubeom/claude-distill)에서 그대로 검수할 수 있습니다.
    - title: "성과"
      content: |
        - npm에 v0.4.1 정식 배포 ([npmjs.com/package/claude-distill](https://www.npmjs.com/package/claude-distill)), 첫 배포 후 3일 만에 주간 233 다운로드
        - 언팩 크기 61.4KB, 파일 13개, 의존성 0개
        - 세션당 평균 비용 $0.01 (7일 실측, 모델 분석까지 간 세션 10%), 게이트를 통과한 세션만 약 $0.10
        - 별도 서버와 락인 없음. 사용자 머신이 Anthropic API와 직접 통신하고 결과는 plain markdown
        - ko/en 자동 분기로 한국어 사용자 진입장벽 제거
        - 환경변수와 dedup hash로 재귀를 두 겹으로 막는 Stop hook 메타 도구 패턴 정립
        - MIT License, 키워드 16개 (claude-code-hook, knowledge-management, post-mortem, meta-tooling 등)
    - title: "회고"
      content: |
        사용자 손이 전혀 가지 않는 도구가 되려면 게이트가 꼭 필요했습니다. Stop hook은 turn마다 실행되므로 비용을 자르는 장치가 있어야 했고, 휴리스틱과 1토큰 LLM yes/no의 2단 구조만으로 호출을 90% 줄였습니다. 기능을 만드는 것보다 그 기능이 일으키는 비용을 설계하는 일이 더 컸습니다.

        Hook 기반 메타 도구는 무한 재귀에 빠지기 쉽습니다. 그래서 환경변수와 dedup hash 두 겹으로 막았습니다. 가드 하나는 언제든 깨질 수 있다는 것을 dogfood 중에 직접 알게 됐습니다.

        i18n은 기술 식별자와 자연어 필드를 나눠서 풀었습니다. enum 키는 영어로 고정하고 문장만 언어별로 나눠, 파이프라인은 언어와 상관없이 같은 키로 동작합니다. 다국어 처리는 데이터 모델을 설계하는 단계에서 정해야 한다는 점을 다시 확인했습니다.

        claude-distill 자체를 Claude Code로 만들었습니다. 만드는 중에 발견한 문제(promptId가 null이라는 점 등)가 README의 첫 번째 dogfood entry로 그대로 들어갔습니다.
  links:
    github: "https://github.com/parksubeom/claude-distill"
    demo: "https://www.npmjs.com/package/claude-distill"
    notion: null
---

Claude Code 사용자가 세션마다 잃어버리는 결정, 실패, 노하우를 transcript에서 자동으로 뽑아 markdown으로 쌓는 Stop hook 기반 글로벌 npm CLI입니다. 4단 게이트(휴리스틱, Haiku LLM, SHA1 dedup, 재귀 가드)로 본 추출 호출을 약 10배 줄였습니다. 의존성 0개, 61KB 패키지이고, transcript 언어(ko/en)를 자동 감지해 따로 설정할 것이 없습니다.
