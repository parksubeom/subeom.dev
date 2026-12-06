---
title: 언커버 (Uncover)
description: 저작권 걱정 없는 음원을 찾고 영상에 미리 맞춰 보는 스트리밍 플랫폼. Recoil 상태 관리와 Audio/Video 동기화 로직 구현.
category: Web
kind: archive
status: Completed
tech_stack: 
- React
- TypeScript
- Recoil
- AWS S3
github_url: "https://github.com/sooknise"
demo_url: null
thumbnail_url: "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/uncover_thumnail.png"
images: []
featured: true
order: 2
start_date: 2023-05-01
end_date: 2023-05-30
detailInfo:
  overview: |
      저작권 걱정 없는 음원을 찾고, 영상에 미리 맞춰 볼 수 있는 스트리밍 플랫폼입니다.
      부트캠프 31개 팀 중 전체 1위로 수상했습니다.
  period: "2023.05"
  team: 팀 프로젝트 (FE 3명, BE 2명)
  role: Frontend Developer
  techStack: 
    - React
    - TypeScript
    - Recoil
    - AWS S3
  sections: 
    - title: 서비스 소개
      content: |
          유튜브 크리에이터를 위한 음원 스트리밍 서비스입니다. 저작권 걱정 없는 음원을 파형(Waveform)으로 보며 고를 수 있습니다.
          
          ![Main UI](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/uncover_main.png)
          
          *▲ 다크 테마 메인 화면*
    - title: "기술적 도전: 영상과 음원 싱크(Sync) 제어"
      content: |
          **배경**
          영상 편집 툴 없이 웹에서 음원이 영상과 어울리는지 확인하는 `피팅룸` 기능이 필요했습니다.
          
          **해결**
          Video와 Audio DOM 요소를 `useRef`로 직접 참조하고, 컨트롤러 하나로 두 미디어의 재생, 일시정지, 볼륨, Seek를 함께 제어하는 동기화 로직을 구현했습니다.
    - title: "트러블슈팅: Client-Side OAuth2 인증 구현"
      content: |
          **문제**
          백엔드 환경 제약 때문에 표준 OAuth2 인증(서버 간 통신으로 인가 코드 교환)을 쓸 수 없었습니다.
          
          **우회 방법 (Client-Side Flow)**
          그래서 클라이언트가 주도하는 인증 흐름을 설계했습니다.
          1. **Code Parsing**: 리다이렉트된 URL에서 `useParams()`로 인가 코드 추출
          2. **Token Exchange**: 클라이언트에서 직접 네이버로 액세스 토큰 요청
          3. **Sync**: 발급받은 토큰과 회원 정보를 자체 서버 DB로 보내 저장
          4. **Session**: 서버에서 서비스 전용 JWT(Access/Refresh)를 발급받아 로컬 스토리지에 보관
          
          ![OAuth Flow](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/uncover_oauthflow.png)
          
          *▲ 클라이언트 주도 인증 흐름을 그린 시퀀스 다이어그램*
          
          **리팩터링 계획**
          보안을 위해 `axios interceptors`로 토큰이 만료되면 자동으로 갱신하고, 인증 로직은 서버로 옮겨 클라이언트가 맡는 부분을 줄일 계획입니다.
  links: 
    demo: null
    github: "https://github.com/sooknise"
    notion: null
---
