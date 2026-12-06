---
title: 항해플러스 아카이빙
description: LMS 과제 제출 이력을 영구 보존하는 서비스. 결함 허용 PR 매칭 알고리즘을 설계하고 4-Layer Fallback 로직을 구현했습니다.
category: Backend
kind: archive
status: Completed
tech_stack: 
- Node.js
- NestJS
- GitHub API
github_url: "https://github.com/parksubeom/hanghae_frontend_7th_archive"
demo_url: "https://parksubeom.github.io/hanghae_frontend_7th_archive/"
thumbnail_url: "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/hanghea_thumnail.png"
images: []
featured: true
order: 3
start_date: 2025-12-01
end_date: 2026-01-01
detailInfo:
  overview: |
      항해플러스 수강생의 과제 제출 이력이 LMS에서 사라지는 문제를 풀려고 만든 아카이빙 서비스입니다.
      결함 허용(Fault Tolerant) 매칭 알고리즘으로 데이터 유실률 0%를 달성했고, 게이미피케이션 요소를 넣어 수강생들의 참여 동기를 높였습니다.
  period: 2025.12 ~ 2026.01
  team: 개인 프로젝트
  role: Full Stack Engineering
  techStack: 
    - Node.js
    - NestJS
    - GitHub API
    - React
    - Tailwind CSS
    - Supabase
  sections: 
    - title: 서비스 배경 및 성과
      content: |
          수강생이 제출한 과제(PR) 링크가 바뀌거나 ID가 달라져 LMS에서 빠지는 일이 잦았습니다. 그래서 GitHub API로 제출 이력을 자동으로 모으는 수집 파이프라인을 만들었습니다.
          
          ![Dashboard UI](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/hanghea_list.png)
          
          **주요 수치**
          - 매칭 정확도: 40% → **95% 이상**
          - 복구: URL 매칭만으로는 찾지 못하던 누락 데이터 **40% 이상** 복구
          - 수동 처리: 사람이 손봐야 하는 케이스를 전체의 **5% 미만**으로 줄임
    - title: "4-Layer Fallback 매칭 알고리즘"
      content: |
          **문제**
          수강생이 PR을 다시 열거나(Re-open), 리포지토리 형식이 바뀌거나, 계정 ID가 맞지 않으면 문자열 매칭만으로는 제출 기록이 제대로 연결된다고 보장할 수 없었습니다.
          
          **해결**
          한 단계에서 매칭에 실패하면 다음 단계로 넘어가 다시 찾는 결함 허용(Fault Tolerant) 알고리즘을 직접 설계했습니다.
          
          ![Logic Diagram](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/hanghae_logic.png)
          
          1. **Normalization (전처리)**: `www` 제거, 끝 슬래시 통일 등으로 URL 형식을 맞춤
          2. **Mapping Table (식별)**: 실명과 GitHub ID가 다른 케이스(약 5%)는 매핑 테이블로 관리해 직접 연결
          3. **Heuristic Search (역추적)**: 과제명(Chapter info) 키워드로 유저의 Event History를 거슬러 올라가, 잘못 적힌 링크를 복구
          4. **Cross-Repo Validation (교차 검증)**: Fork한 리포지토리와 원본 리포지토리의 PR 번호를 대조해 유실된 데이터 추적
    - title: 게이미피케이션과 인터랙티브 UI
      content: |
          **등급 산정 로직**
          점수만 세던 기존 방식을 없애고, 완료율(Completion Rate)과 베스트 프랙티스(BP) 달성 여부를 함께 보는 로직(`ranking.utils.ts`)으로 다시 짰습니다. 등급은 블랙(상위 100%+BP2)부터 화이트까지 6단계입니다.
          
          **3D 플립 카드**
          사용자 프로필 카드에 CSS 3D Transform을 적용해 카드가 뒤집히게 만들었습니다.
          - `perspective`와 `rotateY`로 카드 뒤집기를 구현하고, `will-change` 속성으로 브라우저 렌더링을 최적화했습니다.
          - `cubic-bezier` 이징 값을 직접 조정해 카드가 무게감 있게 넘어가도록 했습니다.
          
          **등급별 테마**
          등급 데이터에 따라 배경 그라데이션, 글래스모피즘(Backdrop Blur), SVG 뱃지, 그림자가 자동으로 바뀌는 스타일 시스템을 만들었습니다.
    - title: 관측 가능성(Observability)
      content: |
          **문제**
          매칭 로직이 복잡해질수록 왜 매칭에 실패했는지 알아내기 어려워졌습니다.
          
          **해결**
          매칭을 돌릴 때마다 성공·실패 원인과 매칭 경로를 정리한 디버깅 리포트(`matching-debug.md`)가 자동으로 만들어지게 했습니다.
          
          ![Dashboard](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/hanghae_dashboard.png)
          
          **결과**
          매칭 실패 원인을 찾는 데 수십 분 걸리던 일을 리포트에서 바로 확인하게 됐습니다. 매칭 결과가 맞는지도 이 리포트로 근거를 보여 줍니다.
    - title: "트러블슈팅: SSR Hydration Mismatch"
      content: |
          **문제**
          배포 서버(UTC)와 클라이언트(KST)의 시간대가 달라 렌더링된 날짜가 어긋나면서 Hydration Error가 났습니다.
          
          **해결**
          1. **환경 통일**: 런타임 진입점에서 `process.env.TZ = 'Asia/Seoul'`을 설정해 서버 시간대를 고정
          2. **UTC 포맷팅**: `getUTCFullYear()` 등으로 서버와 클라이언트의 날짜 포맷을 맞춤
          3. **Safe Hooks**: `useMobile` 등 클라이언트 전용 훅의 초기값을 `false`로 통일해 Mismatch를 막음
  links: 
    demo: "https://parksubeom.github.io/hanghae_frontend_7th_archive/"
    github: "https://github.com/parksubeom/hanghae_frontend_7th_archive"
    notion: null
---
