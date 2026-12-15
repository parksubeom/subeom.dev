---
title: "bumpist-code"
description: "npx 한 번으로 Vue·React·Next.js 프로젝트에 공통 컨벤션, 디자인 시스템, Claude Code 스킬 14종을 세팅하는 프론트엔드 표준 배포 CLI입니다. FSD 아키텍처와 WCAG AA를 기본으로 따릅니다."
category: "Developer Tools"
kind: personal
parent: ai-tools
status: "active"
tech_stack:
  - Node.js
  - npm CLI
  - Claude Code Skills
  - FSD Architecture
  - TypeScript
github_url: "https://github.com/parksubeom/bumpist-fe-guide"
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
    새 프론트엔드 프로젝트를 시작할 때마다 반복되는 세팅이 있습니다. 폴더 구조 컨벤션, 린트·포맷 규칙, 디자인 토큰, 접근성 기준, 최근에는 Claude Code 스킬 세트까지입니다. bumpist-code는 이것을 매번 손으로 옮겨 붙이는 대신 명령 한 줄로 프로젝트에 넣는 CLI입니다.

    `npx bumpist-code@latest init`을 한 번 실행하면 Vue / React / Next.js 프로젝트에 FSD(Feature-Sliced Design) 아키텍처, 공통 디자인 베이스라인, WCAG AA 기준, Claude Code 스킬 14종이 한꺼번에 설정됩니다. 팀마다 다르게 굳어 가는 표준을 설치 한 번으로 맞추는 것이 목표입니다.
  period: "2026-06 ~ 진행 중 (npm v0.6.0 · 주간 308 다운로드 · 322KB)"
  team: "1인 개발"
  role: "전체 기획 · 설계 · CLI 구현 · 스킬 허브 큐레이션 · npm 배포 · 문서화"
  techStack:
    - Node.js 18+
    - npm CLI (npx 실행)
    - Claude Code Skills (스킬 허브)
    - FSD (Feature-Sliced Design)
    - TypeScript
    - ESLint / Prettier
  sections:
    - title: "설치"
      content: |
        ```bash
        # Vue · React · Next.js 프로젝트 루트에서 한 줄
        npx bumpist-code@latest init
        ```

        실행하면 아래 항목이 프로젝트에 세팅됩니다.

        ```
        bumpist-code init
                ▼
          프레임워크 감지 (Vue / React / Next.js)
                ▼
          ├─ FSD 폴더 구조 · 컨벤션 배치
          ├─ 디자인 베이스라인 (토큰 · 공용 컴포넌트 기준)
          ├─ 접근성 기준 (WCAG AA)
          └─ Claude Code 스킬 14종 설치
                ▼
          팀 어디서 시작하든 동일한 표준 위에서 개발
        ```
    - title: "해결하는 문제"
      content: |
        **1. 표준의 파편화 방지**
        프로젝트와 팀마다 폴더 구조, 린트 규칙, 디자인 토큰이 조금씩 달라집니다. 이를 설치 한 번으로 맞춰, 새 프로젝트와 새로 합류한 사람이 같은 출발선에서 시작합니다.

        **2. Claude Code 스킬 허브**
        커밋 준비, 컴포넌트 생성, 슬라이스 생성, API 타입 생성 같은 반복 작업을 Claude Code 스킬 14종으로 표준화해 프로젝트에 같이 넣습니다. Claude Code가 프로젝트 컨벤션을 이미 알고 작업을 시작하게 됩니다.

        **3. 접근성·아키텍처를 기본값으로**
        WCAG AA 접근성 기준과 FSD 아키텍처를 프로젝트를 시작할 때부터 기본값으로 넣습니다.
    - title: "설계 관점"
      content: |
        - **프레임워크 무관 표준, 프레임워크별 배치**: Vue·React·Next.js 각자의 관례는 따르고, 컨벤션·디자인·접근성 같은 상위 표준은 함께 쓰도록 나눠 설계했습니다.
        - **스킬을 코드와 함께 배포**: 문서로만 존재하는 컨벤션은 지켜지지 않습니다. 컨벤션을 Claude Code 스킬로 만들어 실행 가능한 도구로 내려, 팀 규칙과 도구 사이의 간극을 없앴습니다.
        - **npx 일회 실행 우선**: 전역 설치 없이 `npx ...@latest init` 한 줄로 최신 표준을 넣어, 진입 비용을 최소화했습니다.
    - title: "성과"
      content: |
        - npm 정식 배포 (최신 npm v0.6.0, 주간 308 다운로드)
        - 언팩 크기 322KB, Vue·React·Next.js 3개 프레임워크용 표준 번들
        - Claude Code 스킬 14종을 프로젝트에 함께 넣어 컨벤션을 실행 가능한 도구로 제공
  links:
    github: "https://github.com/parksubeom/bumpist-fe-guide"
    demo: "https://www.npmjs.com/package/bumpist-code"
    notion: null
---

`npx bumpist-code@latest init` 한 줄로 Vue·React·Next.js 프로젝트에 FSD 아키텍처, 공통 디자인 베이스라인, WCAG AA 접근성 기준, Claude Code 스킬 14종을 한꺼번에 세팅하는 프론트엔드 표준 배포 CLI입니다. 팀마다 갈라지는 표준을 설치 한 번으로 맞추고, 컨벤션을 실행 가능한 스킬 허브로 함께 배포하는 것을 목표로 혼자 만든 npm 도구입니다.
