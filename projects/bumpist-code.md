---
title: "bumpist-code"
description: "Claude Code가 작업 전에 읽는 프론트엔드 규칙과 스킬 14개를 npx 한 줄로 프로젝트에 넣는 npm CLI입니다. Vue·React·Next.js를 지원하고, 규칙 248개에 번호를 붙여 다른 도구가 가리킬 수 있게 했습니다."
category: "Developer Tools"
kind: personal
parent: ai-tools
status: "active"
tech_stack:
  - Node.js
  - npm CLI
  - Claude Code Skills
  - GitHub Actions
github_url: "https://github.com/parksubeom/bumpist-code"
demo_url: "https://www.npmjs.com/package/bumpist-code"
thumbnail_url: "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-distill/npm-logo.png"
images:
  - "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/claude-distill/npm-logo.png"
featured: true
order: 1
start_date: "2026-07-02"
end_date: null

detailInfo:
  overview: |
    Claude Code에 같은 일을 시켜도 폴더 배치, 상태 관리, 테스트 방식이 프로젝트마다 달랐고, 묻지 않은 패키지를 설치하거나 설정을 바꾸기도 했습니다. 그래서 기준을 규칙 문서로 적어 Claude Code가 작업 전에 읽게 했습니다.

    `npx bumpist-code@latest init`은 Vue·React·Next.js 프로젝트의 `.claude/`에 규칙 문서와 스킬을 복사합니다. 폴더 구조나 설정 파일을 직접 바꾸지는 않고, Claude Code가 그 규칙대로 작업하게 합니다. 빈 폴더에서는 새 프로젝트를 세우는 `setup-fe-project` 스킬도 함께 들어갑니다.
  period: "2026-07 ~ 진행 중 (npm v0.6.0 · 주간 354 다운로드 · 322KB)"
  team: "1인 개발"
  role: "기획 · 규칙 작성 · CLI 구현 · npm 배포 · 문서화"
  techStack:
    - Node.js 18+
    - npm CLI (npx 실행)
    - Claude Code Skills
    - GitHub Actions (OIDC 배포)
  sections:
    - title: "설치"
      content: |
        ```bash
        # 프로젝트 루트에서. vue | react | next (생략하면 package.json에서 자동 감지)
        npx bumpist-code@latest init vue
        ```

        ```
        bumpist-code init
                ▼
          프레임워크 감지 (Vue / React / Next.js)
                ▼
          ├─ .claude/rules   공통 규칙 13개 + 프레임워크별 규칙
          ├─ .claude/skills  스킬 14개 (setup-fe-project는 빈 폴더에서만)
          ├─ docs/ai         CI 워크플로, PR 리뷰 체크리스트 같은 템플릿
          └─ CLAUDE.md       없으면 만들고, 있으면 추가할 줄만 알려 줌
                ▼
          Claude Code가 작업 전에 규칙을 읽음
        ```

        규칙은 프로젝트에 같이 커밋되어 팀원은 clone만 하면 됩니다. 자동으로 바뀌지 않고, 최신 규칙은 `init`을 다시 실행해서 받습니다.
    - title: "해결하는 문제"
      content: |
        **1. AI가 프로젝트마다 다르게 짜던 것**
        같은 일을 시켜도 폴더 배치, 상태 관리, 테스트 방식이 달라졌습니다. 규칙을 프로젝트 안에 두고 Claude Code가 작업 전에 읽게 해, 어느 프로젝트에서든 같은 기준으로 작업하게 했습니다.

        **2. 반복 작업을 스킬로**
        기능 계획, 컴포넌트·슬라이스 생성, API 타입 생성, 커밋과 PR 준비 같은 반복 작업을 스킬로 만들어 규칙과 함께 넣습니다. 규칙을 외우지 않아도 하고 싶은 일을 말하면 됩니다.

        **3. 접근성과 아키텍처 기준을 첫 코드부터**
        WCAG AA 접근성 기준과 FSD(Feature-Sliced Design) 아키텍처를 규칙에 넣어, 처음 쓰는 코드부터 그 기준을 따르게 합니다.
    - title: "설계 관점"
      content: |
        - **규칙은 공통, 배치는 프레임워크별**: Vue·React·Next.js 각자의 관례는 따르고, 컨벤션·디자인·접근성 같은 공통 규칙은 함께 씁니다.
        - **문서가 아니라 작업 전에 읽히는 규칙**: 문서로만 있는 규칙은 지켜지지 않아서, Claude Code가 작업 전에 읽는 규칙과 말로 부르는 스킬로 만들었습니다.
        - **규칙 번호**: 0.6.0부터 규칙 248개에 바뀌지 않는 번호(예: `CORE-001`)를 붙였습니다. 문장이 바뀌어도 번호는 그대로라서, 검사 도구가 어떤 규칙이 깨졌는지 번호로 적고 셀 수 있습니다.
        - **npx 한 줄**: 전역 설치 없이 `npx bumpist-code@latest init` 한 줄로 받습니다. 버전을 고정하려면 `npx bumpist-code@0.6.0 init vue`처럼 적습니다.
    - title: "직접 써 보고 고친 것"
      content: |
        - 0.4.2까지는 Windows와 Node 24에서 설치 자체가 되지 않았습니다. 제 서비스(re-pin)를 이 도구로 시작하면서 알게 됐고, 그때 드러난 다른 문제와 함께 0.5.1에서 고쳤습니다.
        - README대로 빈 폴더에서 `init`해 보니 새 프로젝트를 세우는 스킬이 빠져 있었습니다. 복사할 때 그 스킬을 빼기로 한 예전 판단을 바꿔 0.6.0에서 고쳤습니다.
    - title: "성과"
      content: |
        - npm 정식 배포 (최신 npm v0.6.0, 주간 354 다운로드, 언팩 크기 322KB)
        - 규칙 248개에 번호를 붙여, [Bumpist](/portfolio/bumpist)의 검사 단계가 깨진 규칙을 번호로 적습니다.
        - 0.6.0부터 저장소에 npm 토큰을 두지 않고 GitHub Actions OIDC(trusted publishing)로 배포하며, 출처 증명(provenance)이 붙습니다.
  links:
    github: "https://github.com/parksubeom/bumpist-code"
    demo: "https://www.npmjs.com/package/bumpist-code"
    notion: null
---

`npx bumpist-code@latest init` 한 줄로 Vue·React·Next.js 프로젝트에 Claude Code가 작업 전에 읽는 프론트엔드 규칙과 스킬을 넣는 npm CLI입니다. 같은 일을 시켜도 AI가 프로젝트마다 다르게 짜던 문제를, 규칙을 프로젝트 안에 두고 작업 전에 읽게 하는 방식으로 풀었습니다. [Bumpist](/portfolio/bumpist) 도구 묶음에서 규칙을 맡는 층입니다.
