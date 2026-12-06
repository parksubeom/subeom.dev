---
title: "AI 개발 도구 3종"
description: "Claude Code 를 쓰며 매일 부딪힌 불편을 도구로 만들어 공개했습니다. VS Code 확장 하나와 npm CLI 둘입니다."
summary: "Claude Code를 쓰며 부딪힌 불편을 도구로 만들어 공개한 VS Code 확장 하나와 npm CLI 둘"
category: "Developer Tools"
kind: personal
period: "2026.05 ~ 운영 중"
status: "active"
tech_stack:
  - JavaScript
  - Node.js
  - VS Code Extension API
  - Anthropic API
  - GitHub Actions
featured: false
start_date: 2026-05-03
end_date: null
metric:
  stat: extensionDownloads
  unit: "회"
  label: "Claude Code Skills Panel 확장 누적 다운로드 (매일 갱신)"
evidence:
  - claude-skills-panel-build-story
  - metric-definition-matters-more-than-feature
  - claude-distill-build-story
  - llm-cost-4-stage-gate
  - bumpist-code-build-story
detailInfo:
  overview: |
    세 도구 모두 혼자 기획하고 만들어 공개 마켓과 npm 에 배포했습니다. 위의 다운로드 수는 세 도구 가운데 Skills Panel 확장 하나의 Open VSX + VS Code Marketplace 합산이고(npm 도구 둘은 빠져 있음), 이 사이트가 매일 갱신합니다.
  period: "2026.05 ~ 운영 중"
  team: "1인 개발"
  role: "기획 · 구현 · 배포 · 문서화"
  techStack:
    - JavaScript · Node.js
    - VS Code Extension API
    - Anthropic API
    - Claude Code Hooks
    - GitHub Actions
  sections:
    - title: "결과"
      content: |
        - npm 누적 다운로드: bumpist-code **1,813회**, claude-distill **1,001회** (2026.12.02 npm 다운로드 API 조회)
        - claude-distill: 7일간 직접 써 보니 모델 분석까지 가는 세션 **10%**, 세션당 비용 **$0.01**
    - title: "같은 데이터, 다른 지표"
      content: |
        Skills Panel 은 스킬별 토큰 사용량을 처음에 누적값(203M 토큰)으로 보여 줬습니다. 보는 사람이 판단하려면 '한 번 부를 때 얼마인가'가 필요하다고 보고, 수집 코드는 그대로 둔 채 회당 평균(22.6M 토큰/회)으로 다시 정의했습니다.
    - title: "비용을 먼저 계산하고 만들기"
      content: |
        claude-distill 은 세션마다 모델을 부르면 한 달 $15~30이 든다는 계산에서 출발했습니다. '대부분의 세션엔 남길 게 없다'는 가설을 세우고, 재귀 가드, 중복 제거, 무료 휴리스틱, Haiku 1토큰 yes/no 순으로 걸렀습니다. 대화 원문은 저장하지 않습니다.
  links:
    github: null
    demo: null
    notion: null
---
