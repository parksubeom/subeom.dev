---
title: "A11yGym: 웹 접근성(KWCAG 2.2) 실습 플랫폼"
description: Monaco Editor에서 고친 코드를 iframe에서 렌더링하고, iframe 안에서 axe-core로 접근성을 바로 검사하는 학습 플랫폼
category: Web Platform
kind: archive
status: Completed
tech_stack: 
- Next.js 14
- TypeScript
- Monaco Editor
- axe-core
- Zustand
- Supabase
- TanStack Query
- Tailwind CSS
- shadcn/ui
github_url: "https://github.com/parksubeom/-A11yGym"
demo_url: "https://a11y-gym.vercel.app"
thumbnail_url: "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/a11ygym-thumbnail.png"
images: 
- "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/a11ygym-guide.png"
- "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/a11ygym-main.png"
featured: true
order: 2
start_date: 2026-01-01
end_date: 2026-02-28
detailInfo:
  overview: 코드를 직접 고치며 KWCAG 2.2 가이드라인을 익히는 실습 플랫폼입니다. 사용자는 Monaco Editor에서 접근성 오류가 있는 코드를 고치고, 미리보기와 axe-core 접근성 검사로 결과를 바로 확인합니다.
  period: 2026.01 ~ 2026.02
  team: 개인 프로젝트
  role: Full Stack (기획/디자인/개발)
  techStack: 
    - Next.js 14
    - TypeScript
    - Monaco Editor
    - axe-core
    - Zustand
    - Supabase
  sections: 
    - title: 핵심 기능
      content: |
          ### 1. 코드 에디터
          - Monaco Editor로 VSCode와 같은 편집 환경 구성
          - 구문 강조와 자동 완성
          - React JSX와 HTML 코드 작성 지원
          
          ### 2. 실시간 미리보기
          - 사용자 코드를 iframe 샌드박스에 격리해 실행
          - React JSX를 HTML로 변환해 바로 렌더링
          
          ### 3. 접근성 자동 검사
          - axe-core 엔진으로 WCAG/KWCAG 준수 여부 검사
          - 색 대비, alt 텍스트, 키보드 접근성 등 자동 검사
          - A11y 트리를 그려 접근성 구조 표시
          
          ### 4. 단계별 학습 챌린지
          - KWCAG 2.2의 4가지 원칙(POUR)에 맞춰 챌린지 구성
          - 챌린지마다 초기 코드, 힌트, 정답 코드 제공
    - title: "기술적 도전 1: iframe 내 axe-core 실행"
      content: |
          ### CommonJS와 브라우저 호환성 문제
          
          **문제**: npm으로 받은 axe-core는 Node.js 환경을 전제로 exports 키워드를 씁니다. 브라우저 iframe에는 이 전역 변수가 없어 ReferenceError가 났습니다.
          
          **해결**: CommonJS 환경을 흉내 내는 Shim 스크립트를 먼저 주입해, module, exports, process 같은 전역 변수를 미리 선언했습니다.
    - title: "기술적 도전 2: React JSX를 HTML로 변환"
      content: |
          ### 경량 파서 구현
          
          **문제**: 사용자가 쓴 React JSX 코드를 iframe에서 렌더링하려면 className은 class로, tabIndex는 tabindex로 바꿔야 했습니다.
          
          **해결**: Babel이나 SWC 같은 무거운 번들러 대신 정규식 기반 경량 변환기를 직접 만들었습니다. className, htmlFor, tabIndex 등 주요 JSX 속성을 HTML 속성으로 바꿉니다.
          
          **장점**: 밀리초 단위로 끝나고, 동작을 예측하기 쉽습니다. 학습 시나리오에 필요한 패턴은 이 정도로 충분히 다룹니다.
          
          **한계**: 복잡한 이벤트 핸들러나 React 컴포넌트는 지원하지 않습니다.
    - title: "기술적 도전 3: 비동기 분석 Race Condition"
      content: |
          ### 3단계로 중복 실행 막기
          
          **문제**: 코드 실행 버튼을 빠르게 연타하거나 여러 이벤트가 겹치면 'Axe is already running' 에러가 났습니다. axe-core는 분석을 동시에 여러 개 돌릴 수 없게 설계되어 있습니다.
          
          **해결**: 세 곳에서 중복 실행을 막았습니다.
          
          1. 분석 프로세스: Promise를 ref로 추적해, 이전 실행이 끝날 때까지 기다립니다.
          2. 스케줄링: 플래그로 같은 이벤트가 두 번 호출되지 않게 합니다.
          3. axe.run() 호출부: API를 부르는 곳에서도 한 번 더 중복 실행을 막습니다.
          
          ref는 finally 블록에서 초기화합니다.
    - title: 트러블슈팅 사례
      content: |
          ### 1. shadcn/ui Tabs 언마운트 문제
          
          **문제**: 탭을 바꾸면 iframe이 언마운트되어 렌더링 결과가 사라짐
          
          **해결**: forceMount 속성으로 모든 탭의 콘텐츠를 DOM에 유지
          
          **결과**: 탭을 오가도 iframe 상태가 그대로 남음
          
          ### 2. CSV 인코딩 문제
          
          **문제**: KWCAG 지침 CSV가 CP949 인코딩이라 Node.js에서 한글이 깨짐
          
          **해결**: PowerShell 스크립트로 UTF-8로 바꾼 뒤 TypeScript 상수를 자동 생성하는 파이프라인 구축
          
          **결과**: KWCAG 지침 33개를 타입이 붙은 상수로 자동 생성
          
          ### 3. Next.js SSR과 Zustand persist 충돌
          
          **문제**: 서버 렌더링 중 window is not defined 에러 발생
          
          **해결**: 클라이언트 환경인지 확인하는 분기를 넣어, 서버에서는 no-op 스토리지 반환
          
          ### 4. 사용자 피드백 기반 개선
          
          - 메인 화면으로 돌아갈 방법이 없다는 피드백을 받고 홈 아이콘 버튼을 추가했습니다.
          - preview가 작동하지 않는다는 피드백을 받고 JSX를 HTML로 바꾸는 변환 기능을 만들었습니다.
          - 챌린지를 바꿔도 이전 결과가 보이던 문제는 상태 초기화 로직을 넣어 고쳤습니다.
    - title: 아키텍처 및 기술 선택
      content: |
          ### 프론트엔드 아키텍처
          
          - app/: challenges 동적 라우팅
          - components: Editor, PreviewPanel, A11yTree, IssuesList
          - hooks: useAxeAnalysis, useChallenge
          - store: Zustand 전역 상태
          
          ### 기술 스택 선택 이유
          
          - Next.js 14: Server Components로 초기 로딩 최적화
          - Monaco Editor: VSCode와 같은 편집 환경
          - axe-core: 업계 표준 접근성 검사 엔진
          - Supabase: PostgreSQL 기반 실시간 데이터베이스
          - TanStack Query: 서버 상태 캐싱과 동기화
    - title: 성과 및 학습
      content: |
          ### 개발 성과
          
          - KWCAG 2.2 지침 33개 중 핵심 지침을 챌린지로 구현
          - 3단계 중복 실행 방지로 axe-core 안정성 99% 이상 달성
          - 정규식 기반 파서로 JSX를 HTML로 평균 5ms 이내에 변환
          - 코드 작성부터 검증 결과까지 1초 이내
          
          ### 기술적 학습
          
          - 모듈 시스템: CommonJS, ESM, UMD 차이와 브라우저 호환성 처리
          - 비동기 프로그래밍: Promise 추적, Race Condition 방지
          - 샌드박스 환경: iframe 보안 모델, eval() 컨텍스트 제어
          - 접근성 도구: axe-core 내부 동작 원리, WCAG 규칙 구현
          
          ### 사용자 피드백
          
          이론으로만 배우던 웹 접근성을 손으로 익힐 수 있어 좋았다는 평가를 받았습니다. 코드를 고치고 바로 결과를 확인하니 학습 속도가 빨랐다는 반응도 있었습니다.
    - title: 향후 개선 방향
      content: |
          ### 단기 계획
          
          1. Babel 파서 도입으로 모든 JSX 패턴 지원
          2. AST 기반 검증으로 정확도 향상
          3. 33개 지침 전체 챌린지화
          4. 난이도 시스템(입문/중급/고급)
          
          ### 중기 계획
          
          1. iframe 내 React 런타임 실행
          2. 실시간 협업 기능(Supabase Realtime)
          3. 진행도 트래킹 및 시각화
          4. 커뮤니티 솔루션 공유
          
          ### 장기 계획
          
          1. 다국어 지원(WCAG/KWCAG)
          2. AI 힌트 시스템(LLM 활용)
          3. Web Worker로 성능 최적화
          4. React Native 모바일 앱
    - title: 돌아보며
      content: |
          ### 1. Node.js용 라이브러리는 모듈 시스템부터 확인합니다
          
          Node.js용 라이브러리를 브라우저에서 쓸 때는 호환성 레이어가 필요한지 먼저 봅니다. CommonJS Shim은 이제 기본으로 챙기는 도구가 됐습니다.
          
          ### 2. 비동기 작업은 ref로 추적합니다
          
          Promise 기반 비동기 작업은 ref로 추적하고, 이전 실행이 끝날 때까지 기다리게 만듭니다.
          
          ### 3. 파서는 정규식으로 시작했습니다
          
          학습용 플랫폼에서는 Babel 같은 완전한 파서보다, 사용 사례의 99%를 다루는 간단한 정규식 파서가 더 나을 수 있다고 봤습니다.
          
          ### 4. 고칠 곳은 사용자 피드백이 알려 줬습니다
          
          홈 아이콘 버튼과 JSX 변환 기능은 사용자 피드백을 받고 만들었습니다. 베타 테스터의 한 마디가 며칠간 고민한 설계보다 방향을 더 분명하게 잡아 줬습니다.
    - title: 관련 글
      content: |
          기술적 도전과 해결 과정은 블로그 글에 자세히 적었습니다.
          
          [A11yGym 개발기: 웹 접근성 학습 플랫폼을 만들며 마주한 기술적 도전들](/blog/a11y-gym-development-challenges)
          
          블로그 글에는 다음 내용이 더 있습니다.
          
          - iframe 내 axe-core 실행 시 exports is not defined 에러 해결
          - Axe is already running 에러를 막는 3단계 방어
          - React JSX를 HTML로 바꾸는 정규식 패턴 전체 코드
          - 사용자 피드백 기반 개선 사례
          - CSV 인코딩 문제 해결 파이프라인
          
          전체 소스 코드는 GitHub 저장소에 있습니다.
  links: 
    blog: /blog/a11y-gym-development-challenges
    demo: "https://a11y-gym.vercel.app"
    github: "https://github.com/parksubeom/-A11yGym"
---

# A11yGym

KWCAG 2.2 가이드라인을 실습으로 익히는 웹 접근성 학습 플랫폼입니다.

iframe 샌드박스에서 사용자 코드를 실행하고, axe-core로 접근성을 바로 검사합니다.
