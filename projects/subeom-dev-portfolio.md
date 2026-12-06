---
title: AI 협업 포트폴리오 (subeom.dev)
description: Next.js 15, FSD 아키텍처, Supabase로 만들고 AI와 협업해 완성한 개인 포트폴리오 플랫폼입니다.
summary: "지금 보고 있는 이 사이트. Next.js 15와 Supabase로 만든 블로그 겸 포트폴리오"
category: Web Platform
kind: personal
evidence: []
status: active
tech_stack: 
- Next.js 15
- TypeScript
- Tailwind CSS
- Supabase
- FSD Architecture
- MDX
github_url: "https://github.com/parksubeom/subeom.dev"
demo_url: "https://subeomdev.vercel.app"
thumbnail_url: "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/subeom-portfolio.png"
images: 
- "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/subeom-portfolio_detail.png"
featured: true
order: 1
start_date: 2025-12-27
end_date: null
detailInfo:
  overview: |
      기획부터 배포까지 직접 정한 'AI-Native 파이프라인'으로 만든 Next.js 15 기반 포트폴리오 플랫폼입니다.
      AI의 환각(Hallucination)을 통제하고 의도한 결과를 얻으려고 단계적 프롬프팅과 문서 기반 개발(Doc-Driven) 방법론을 적용했고, 혼자 개발하면서 FSD 아키텍처를 구현했습니다.
  period: 2025.12 ~ 운영 중
  team: 개인 프로젝트 (with AI Agent)
  role: Full Stack (기획/디자인/개발)
  techStack: 
    - Next.js 15
    - TypeScript
    - Supabase
    - FSD Architecture
    - Giscus
    - Tailwind CSS
  sections: 
    - title: "AI-Native Pipeline 3단계"
      content: |
          AI에게 코드를 바로 요청하지 않고, 미리 설계한 3단계 파이프라인에 맞춰 일을 맡겼습니다.

          **1. Context Injection (맥락 주입)**
          - Gemini Gems 등에 프로젝트 아키텍처(FSD), 코딩 컨벤션, 기술 스택 제약을 미리 '시스템 프롬프트'로 넣어, AI가 프로젝트 맥락을 알고 같은 규칙으로 코드를 쓰도록 했습니다.

          **2. Phased Prompting (단계적 프롬프팅)**
          - 복잡한 기능은 한 번에 요청하지 않고 기획(전략), 인터페이스(Type), 구현(Code) 3단계로 나눠 지시했습니다. 앞 단계의 산출물을 다음 단계의 프롬프트로 넣어 구현 오류를 크게 줄였습니다.

          **3. Doc-Driven Verification (문서 기반 검증)**
          - 구현 전에 AI에게 변경 사항 명세서를 먼저 쓰게 했습니다. 코드를 쓰기 전에 제가 명세서의 논리 오류를 검수하고 승인하는 절차를 두어, 롤백 비용을 최소화하고 요구 스펙에 정확히 맞는 결과물을 얻었습니다.
    - title: 아키텍처와 기술 결정
      content: |
          **Core & Framework**
          - **Next.js 15 (App Router)**: 서버 컴포넌트(RSC) 기반으로 초기 로딩 속도를 최적화했습니다.
          - **FSD Architecture**: 기능(Features) 단위로 폴더를 나눠 응집도는 높이고 결합도는 낮췄습니다.

          **Data & Content**
          - **Supabase**: PostgreSQL로 메타데이터를 관리하고, RPC 함수로 조회수 로직을 구현했습니다.
          - **MDX Engine**: `next-mdx-remote`와 `rehype` 플러그인을 커스텀해 블로그 엔진을 만들었습니다.
    - title: "성능 최적화: SSR에서 ISR로 전환"
      content: |
          **Problem**
          처음에는 `force-dynamic`으로 요청마다 DB를 조회했습니다. 트래픽이 늘면 DB 부하와 응답 지연이 생길 것이 걱정됐습니다. 반대로 정적(Static)으로 배포하면 새 글이 반영되지 않았습니다.

          **Solution: ISR (Incremental Static Regeneration) with Environment-Based Strategy**
          `revalidate` 옵션을 환경마다 다르게 설정해 개발 편의성과 프로덕션 성능을 함께 챙겼습니다.
          - **개발 환경**: `revalidate: 0`으로 캐시 없이 항상 최신 데이터를 가져와, Supabase 데이터를 바꾸면 바로 반영
          - **프로덕션 환경**: `revalidate: 60`으로 정적 페이지를 60초 동안 캐시해 응답 속도 80-90% 개선 (200-500ms → 10-50ms)

          정적 페이지의 속도와 동적 페이지의 데이터 최신성을 함께 얻었고, 프로덕션에서 불필요한 DB 요청을 90% 이상 줄였습니다.
    - title: Serverless 댓글 시스템 (Giscus)
      content: |
          별도 백엔드 없이 GitHub Discussions API를 쓰는 Giscus를 도입했습니다.
          - **Theme Sync**: `next-themes`와 연동해 시스템/유저 설정에 따라 다크모드가 바로 반영되도록 구현.
          - **Security**: Repo ID 등 민감 정보를 환경 변수(`NEXT_PUBLIC_`)로 분리해 보안성을 확보했습니다.
    - title: "트러블슈팅: 배포 환경 이슈"
      content: |
          **1. Vercel 환경 변수와 따옴표 이슈**
          - **Issue**: 로컬에선 잘 되던 Giscus가 배포 환경에서 `Repository not found` 에러 발생.
          - **Cause**: Vercel 환경 변수 값에 따옴표(`"`)까지 넣어 입력한 것이 원인 (문자열 리터럴로 인식됨).
          - **Fix**: 따옴표를 빼고 순수 문자열만 입력한 뒤 Redeploy해 해결.

          **2. Supabase Schema Cache (PGRST202)**
          - **Issue**: RPC 함수(`increment_view_count`) 생성 직후 API 호출 시 `Function not found` 에러 발생.
          - **Fix**: 함수는 DB에 있지만 API Gateway의 캐시가 갱신되지 않은 것을 확인하고, 대시보드에서 `Reload Schema Cache`를 실행해 해결.
  links: 
    demo: "https://subeomdev.vercel.app"
    github: "https://github.com/parksubeom/subeom.dev"
    notion: null
---

# subeom.dev\n\nAI Co-Pilot과 함께 만든 FSD 아키텍처 기반의 포트폴리오 사이트입니다.
