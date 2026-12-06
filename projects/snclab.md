---
title: "웹 접근성 진단 · 개선"
description: "금융·공공·대기업 웹 서비스를 WCAG 기준으로 진단하고, 고쳐야 할 마크업과 상호작용을 직접 구현해 넘겼습니다."
summary: "금융·공공·대기업 웹 서비스를 WCAG 기준으로 진단하고, 고칠 마크업과 상호작용을 직접 구현해 넘긴 일"
category: "Work"
kind: work
org: "(주)에스앤씨랩"
period: "2024.09 ~ 2026.02"
status: "Completed"
tech_stack:
  - WCAG 2.2
  - ARIA
  - React
  - NVDA
  - VoiceOver
featured: false
start_date: 2024-09-01
end_date: 2026-02-28
metric:
  value: "81% → 96%"
  label: "CJ 그룹 웹 접근성 준수율"
evidence: []
detailInfo:
  overview: |
    장애인 이용자도 서비스를 쓸 수 있는지 국제 표준(WCAG)에 맞춰 진단하고, 고쳐야 할 마크업과 상호작용을 직접 구현해 넘기는 일을 했습니다.
  period: "2024.09 ~ 2026.02"
  role: "연구원 · 접근성 진단과 개선 구현"
  techStack:
    - WCAG 2.2 / 3.0
    - 시맨틱 HTML · ARIA
    - React · TypeScript
    - NVDA · VoiceOver
  sections:
    - title: "한국예탁결제원"
      content: |
        홈페이지를 WCAG AA 기준으로 진단했습니다. Swiper 슬라이더와 캘린더 피커 같은 외부 라이브러리에서 ARIA 속성이 빠지고 초점 순서(WCAG 2.4.3)가 어긋나는 오류는, 라이브러리가 그린 DOM 에 ref 와 useEffect 로 tabindex·role·aria-label 을 주입해 고쳤습니다. 외부 라이브러리를 유지한 채 AA 기준을 충족했습니다.
    - title: "CJ 그룹"
      content: |
        쇼핑몰과 콘텐츠 플랫폼을 자동화 도구와 함께 스크린 리더(NVDA·VoiceOver), 키보드 수동 테스트로 진단했습니다. 반복되는 오류 패턴에서 ARIA 를 내장한 공통 UI 컴포넌트를 제안했고, 심각도와 수정 난이도로 즉시 고칠 항목과 구조를 바꿀 항목을 나눠 개발팀에 전달했습니다. 접근성 준수율 **81% → 96%**(인증 기준 95% 이상) 달성에 기여했습니다.
    - title: "저축은행중앙회 · 신협"
      content: |
        - 접근성 감리와 웹 접근성 품질 인증(WA) 심사 대응에서 1차 통과율 **95%**.
        - 개발사와의 소통 언어를 표준화한 가이드라인을 배포해 평균 재진단 횟수를 **2.5회 → 0~1회**로 줄였습니다.
        - WCAG 명세를 사내 지식베이스로 정리하고 비개발 직군을 교육해 질의 메일을 **40%** 줄였습니다.
  links:
    github: null
    demo: null
    notion: null
---
