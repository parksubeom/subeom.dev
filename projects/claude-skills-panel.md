---
title: "Claude Code Skills Panel"
description: "Claude Code 슬래시 커맨드를 클릭 한 번으로 실행하는 VS Code 확장입니다. 누적 18,626 다운로드(Open VSX + VS Code Marketplace)에 평점 5.0이고, 7일 만에 v0.44.6까지 올려 4개 IDE, 4개 언어로 배포했습니다."
category: "Developer Tools"
kind: personal
parent: ai-tools
status: "active"
tech_stack:
  - VS Code Extension API
  - Node.js
  - JavaScript
  - HTML/CSS
  - GitHub Actions
github_url: "https://github.com/parksubeom/claude-skills-panel"
demo_url: "https://open-vsx.org/extension/parksubeom/claude-skills-panel"
thumbnail_url: "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/panel-main.png"
images:
  - "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/panel-main.png"
  - "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/panel-bottom.png"
  - "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/demo-card-click.gif"
  - "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/demo-exec-mode.gif"
  - "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/demo-edit-modal.gif"
  - "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/demo-theme.gif"
  - "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/demo-locale.gif"
  - "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/buddy-lineup.png"
  - "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/buddy-lineup-full.png"
featured: true
order: 1
start_date: "2026-05-03"
end_date: null

detailInfo:
  overview: |
    Claude Code(Anthropic 공식 CLI/IDE 도구)는 모든 기능을 슬래시 커맨드로 실행하는 구조입니다. 플러그인이 늘면서 외워야 할 커맨드가 30개를 넘었고, 자주 쓰는 커맨드를 한눈에 보고 클릭으로 실행하고 싶어 만들기 시작했습니다.

    `~/.claude/` 아래(`skills/`, `commands/`, `plugins/cache/`)를 자동으로 스캔해 슬래시 커맨드를 모두 카드 그리드로 보여 주고, 클릭 한 번으로 클립보드 복사, 자동 붙여넣기, 터미널 전송을 하는 패널입니다. 여기에 커맨드 사용 패턴에 따라 RPG 클래스가 정해지는 픽셀 버디 게이미피케이션을 붙였습니다.
  period: "2026-05-03 ~ 진행 중 (현재 v0.44.6, 7일간 45개 릴리즈)"
  team: "1인 개발 (기획 / 디자인 / 개발 / 배포 / 마케팅 전담)"
  role: "VS Code Extension 풀스택 · CI/CD 파이프라인 · 다국어 i18n · 픽셀 아트 디자인 검수"
  techStack:
    - VS Code Extension API
    - Node.js
    - Vanilla JavaScript
    - Webview API
    - HTML/CSS (CSS Custom Properties)
    - GitHub Actions
    - ffmpeg + gifski
  sections:
    - title: "스크린샷"
      content: |
        **메인 패널 뷰**

        ![Activity Bar 메인 패널](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/panel-main.png)

        Activity Bar에 도킹한 메인 패널입니다. 자동으로 찾은 슬래시 커맨드가 카드 그리드로 표시됩니다.

        **하단 패널 뷰 (IDE 사용자용)**

        ![Bottom Panel 뷰](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/panel-bottom.png)

        IDE에서는 하단 패널에 가로 레이아웃으로 표시됩니다.
    - title: "주요 기능"
      content: |
        **1. 자동 디스커버리**
        `~/.claude/skills/`, `commands/`, `plugins/cache/<marketplace>/<plugin>/<version>/`를 재귀 스캔해 슬래시 커맨드를 모두 찾아 보여 줍니다. 카드에 마우스를 올리면 플러그인별 출처(예: `🧩 superpowers @claude-plugins-official`)가 표시됩니다.

        **2. 3가지 실행 모드**

        ![3가지 실행 모드 데모](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/demo-exec-mode.gif)

        - `▶ Paste`: 클립보드 복사 후 활성 입력창에 자동 붙여넣기
        - `▶💬 Term`: 활성 터미널로 직접 전송, 카드별 프롬프트 템플릿(`{cmd}` 플레이스홀더) 지원
        - 초기 `▶ Auto` 모드는 React 입력 컴포넌트와 충돌이 잦아 v0.39에서 제거

        **3. 개인화 / 커스터마이징**

        ![카드 편집 모달](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/demo-edit-modal.gif)

        카드별 별칭·노트·아이콘·그룹·프롬프트 템플릿·숨김 처리, 6슬롯 Quick Bar(드래그&드롭, 단축키 1부터 6까지), 설정 export/import(JSON 클립보드 동기화)를 지원합니다.

        ![3테마 토글](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/demo-theme.gif)

        테마 3종(Dark / Retro CRT / Gameboy LCD)과 언어 4종(en/ko/ja/zh)을 전환할 수 있습니다.

        ![다국어 데모](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/demo-locale.gif)

        **4. 토큰 사용량 추적 (opt-in)**
        `~/.claude/projects/*.jsonl`에서 `message.usage` 필드만 incremental 파싱합니다. `<command-name>` 마커와 `uuid`/`parentUuid` 체인을 따라 사용량을 슬래시 커맨드별로 나누고, `22.6M tok/run` 형태로 회당 평균을 보여 줍니다. 프롬프트와 응답 본문은 일절 읽지 않고, 모든 데이터는 메모리에만 둡니다.

        **5. 플러그인 마켓플레이스 브라우저**
        등록된 마켓플레이스 전체의 카탈로그를 모달 하나에서 검색합니다. `/plugin install <name>@<marketplace>` 명령은 현재 실행 모드로 클릭 한 번에 보냅니다.

        **6. 픽셀 게이미피케이션 (Buddy Yard)**

        ![Buddy Yard RPG 클래스 라인업](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/buddy-lineup.png)

        슬래시 커맨드 사용 패턴에 따라 RPG 클래스(검사/닌자/마법사 등 10종)가 정해지고, LV.1 견습부터 LV.5 전설까지 5단계로 성장합니다.

        ![Buddy Yard 풀 라인업](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-skills-panel/buddy-lineup-full.png)

        Claude가 작업하는 동안에는 사이드 스크롤러식 몬스터 배틀(클래스별 공격 이펙트, 데미지 숫자, 크리티컬)이 나오고, 작업이 끝나면 8-bit 3-tone 차임이 울립니다.
    - title: "기술 과제와 트러블슈팅"
      content: |
        **1. JSONL 토큰 추적: `promptId` 대신 UUID 체인 (v0.44.5)**
        토큰 추적 카드 라벨의 매칭이 0건이었습니다. 디버깅해 보니 Claude Code의 JSONL은 어시스턴트 라인의 `promptId`를 항상 `null`로 기록하고 있었습니다. `promptId` 인덱스를 버리고 `uuidToCmd`와 `uuidToParent` 두 인덱스로 바꿨습니다. 어시스턴트 라인은 `parentUuid`에서 시작해 부모 체인을 최대 100홉까지 거슬러 올라가고, 가장 가까운 커맨드 마커에 사용량을 붙입니다. 그 결과 단일 세션의 `/full-flow` 203M 토큰을 정확히 수집했습니다.

        **2. 토큰 메트릭을 누적에서 회당 평균으로 (v0.44.6)**
        `/full-flow 203M tokens` 같은 누적 라벨로는 어떤 스킬이 무거운지 알 수 없었습니다. 회당 평균(`총합 ÷ 호출 횟수`)으로 바꿔 `/full-flow 22.6M tok/run`처럼 호출 한 번의 무게가 바로 보이게 했습니다. 데이터는 그대로이고 보여 주는 기준만 바꿨습니다.

        **3. Webview의 `window.confirm()` 차단 (v0.40.0)**
        VS Code와 Cursor의 Webview는 `window.confirm()`을 아무 알림 없이 막습니다. 픽셀 스타일 confirm 모달을 직접 만들고 z-index를 다른 모달보다 높게 두어, 확인을 거치는 흐름이 모두 다시 동작하게 했습니다.

        **4. CSS Grid `auto-fit` 회귀 (v0.38.0)**
        빈 슬롯이나 잠긴 슬롯과 채워진 슬롯은 그리드 아이템 크기 계산이 달라 슬롯이 겹쳤습니다. `repeat(6, minmax(0, 1fr))`로 6열을 고정하고 `box-sizing: border-box`, `min-width: 0`을 줬습니다. 280px보다 좁으면 컨테이너 쿼리로 2행 3열로 바뀝니다.

        **5. 보안 다층 방어 (v0.44.4)**
        자체 보안 리뷰에서 찾은 공격 표면 3가지를 미리 막았습니다.
        - Prototype pollution: `__proto__` / `constructor` / `prototype` 거부 가드, 설정 import 시 재귀 제거
        - HTML escape: 서드파티 마켓플레이스 카탈로그의 모든 필드에서 `& < > " '`를 빠짐없이 escape
        - Path traversal: `resolveIconPath`가 `ICONS_DIR` 경계를 벗어나는 절대 경로/`../` 시도를 모두 차단

        **6. 클래스별 공격 이펙트 (v0.43.0)**
        클래스 10개의 공격 모션을 `ATTACK_EFFECTS` 맵 하나와 키프레임 3개(`projectile`/`melee`/`aura`)로 묶었습니다. 발사체 궤적은 CSS Custom Properties(`--dx`, `--dy`)로 계산해, 새 공격은 코드 한 줄로 추가합니다.
    - title: "성과"
      content: |
        - 누적 18,626 다운로드, 평점 5/5.0 (Open VSX 16,690 + VS Code Marketplace 1,936)
        - 7일 동안 v0.20.0(MVP) → v0.44.6, Open VSX에 33개 버전 게시 (GitHub Actions 자동 배포로 수동 작업 0)
        - 4개 IDE, 2개 마켓플레이스에 배포 (VS Code · Cursor · Windsurf · VSCodium / VS Code Marketplace · OpenVSX)
        - 4개 언어(en/ko/ja/zh) i18n 220+ 키, 키 파리티 검증 스크립트로 회귀 방지
        - 플러그인 243+개를 검색할 수 있는 통합 마켓플레이스 브라우저 내장
        - 보안 이슈 3가지를 외부 노출 전에 자체 패치 (prototype pollution, XSS, path traversal)
        - 마케팅 자산 (한국어 README, 데모 GIF 5종, 스크린샷, FUNDING.yml, CONTRIBUTING.md, MIT License)
    - title: "회고"
      content: |
        토큰 추적 기능은 v0.40에서 넣었지만, 제 역할을 한 것은 v0.44.6에서 지표를 누적 토큰에서 회당 평균으로 다시 정의한 뒤였습니다. 데이터도 코드량도 같았고 지표의 정의만 바뀌었습니다. 기능을 더하는 것보다 지표를 어떻게 정의하느냐가 더 중요하다는 것을 이때 배웠습니다.

        Webview의 제약(`window.confirm` 차단, CSP, 메시지 패싱 보안)에는 원칙 하나를 정해 대응했습니다. 'Webview는 외부 코드 실행 환경이며, 내부에서 들어오는 모든 경계 데이터는 검증한다'는 원칙입니다. 자체 confirm 모달, prototype pollution 가드, HTML escape, path traversal 방어가 모두 이 원칙에서 나왔습니다.

        Claude Code로 기획, 구현, 테스트, 문서, 배포 사이클을 혼자 돌렸고, 그래서 7일 만에 45개 릴리즈와 4개 언어 220+ 키, 마케팅 자산까지 준비했습니다. Claude Code용 도구를 Claude Code로 만든 프로젝트입니다.
  links:
    github: "https://github.com/parksubeom/claude-skills-panel"
    demo: "https://open-vsx.org/extension/parksubeom/claude-skills-panel"
    notion: null
---

Claude Code 슬래시 커맨드를 카드 그리드로 보여 주고 클릭 한 번으로 실행하는 VS Code 확장입니다. 자동 디스커버리, 3가지 실행 모드, 토큰 사용량 추적, 플러그인 마켓플레이스 브라우저, 픽셀 RPG 게이미피케이션을 담은 1인 사이드 프로젝트입니다. 7일 동안 45개 릴리즈를 내며 4개 IDE, 4개 언어, 2개 마켓플레이스에 배포했고, 누적 다운로드는 18,000+입니다.
