---
title: 애니스쿨 (Anyschool)
description: 얼굴 공개 부담 없이 나를 표현할 수 있는 랜덤 동물 캐릭터 생성 서비스. AWS Lambda로 이미지 처리 파이프라인을 구축했습니다.
category: Web
kind: archive
status: Completed
tech_stack: 
- React
- AWS Lambda
- S3
- Dom-to-image
github_url: "https://github.com/parksubeom/Ani_School"
demo_url: "https://parksubeom.github.io/Ani_School/"
thumbnail_url: "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/anischool_thumnail.png"
images: []
featured: true
order: 1
start_date: 2023-02-01
end_date: 2023-03-31
detailInfo:
  overview: |
      얼굴 공개 부담 없이 나를 표현할 수 있는 랜덤 동물 캐릭터 생성 서비스입니다.
      사용자는 파츠를 골라 조합하거나 완전 랜덤으로 캐릭터를 만들고, 이미지로 저장합니다.
  period: 2023.02 ~ 2023.03
  team: 개인 프로젝트
  role: Full Stack (기획/디자인/개발)
  techStack: 
    - React
    - AWS Lambda
    - S3
    - Dom-to-image
    - File-saver
  sections: 
    - title: 확률 분포를 이용한 랜덤 로직
      content: |
          **1. 상태로 파츠 조합하기**
          `Math.random()`으로 만든 인덱스 값을 상태(State)에 저장하고, 각 파츠 컴포넌트가 그 인덱스의 이미지를 렌더링하도록 했습니다. 부모와 자식 사이 Depth가 깊어질수록 Props Drilling 때문에 코드가 복잡해졌습니다. 이를 풀려고 상태 끌어올리기(State Lifting) 패턴을 적용했고, 이 과정에서 전역 상태 관리(Global State)가 왜 필요한지 배웠습니다.
          
          **2. 희귀(Rare) 아이템 확률 로직**
          뽑는 재미를 주려고 희귀 파츠의 등장 확률을 조정했습니다.
          - `Math.round()` 함수가 0.5 단위로 반올림하는 특성을 이용했습니다.
          - 0번(첫 번째)과 마지막 인덱스는 반올림되는 범위가 절반(0~0.49, n.5~n.99)뿐이라, 중간 숫자보다 덜 나옵니다. 이 차이를 레어 아이템 확률로 써서 가중치 함수를 따로 만들지 않았습니다.
          
          보안이 중요하지 않은 토이 프로젝트라 `Math.random`을 썼습니다. 암호학적으로 안전한 난수가 필요하면 `window.crypto.getRandomValues()`를 써야 한다는 것도 이때 알았습니다.
    - title: Virtual DOM 환경에서 이미지 캡처
      content: |
          **문제**
          완성한 캐릭터를 사용자 기기에 저장하려면 렌더링된 화면을 이미지로 바꿔야 했습니다. 하지만 React의 Virtual DOM 환경에서는 `querySelector` 등으로 DOM을 직접 조작하는 것을 피해야 했습니다.
          
          **해결: useRef와 Dom-to-image**
          - 캡처할 컨테이너에 `useRef`를 붙여, React 라이프사이클을 건드리지 않고 DOM 노드에 접근했습니다.
          - `dom-to-image`로 그 노드를 Blob 데이터로 바꾼 뒤, `File-saver` 라이브러리의 `saveAs()` 메서드로 다운로드를 띄우는 비동기 흐름을 만들었습니다.
    - title: "Lighthouse 성능 최적화: 62점 → 90점"
      content: |
          **측정**
          처음 배포한 뒤 Lighthouse 퍼포먼스 점수는 62점이었습니다. SEO와 사용자 경험을 위해 리소스와 코드를 최적화했습니다.
          
          | Before (62점) | After (90점) |
          | :---: | :---: |
          | ![Before](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/anischool_lighthouse-before.png) | ![After](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/anischool_lighthouse-after.png) |
          
          **한 일**
          1. **리소스**: PNG 에셋을 모두 WebP로 바꿔 용량을 약 80% 줄였고, 업로드 이미지는 AWS Lambda로 자동 리사이징했습니다.
          2. **코드**: 초기 로딩에 필요 없는 리소스는 Lazy Loading으로 미루고, Tree Shaking으로 쓰지 않는 모듈을 빼 번들 크기를 줄였습니다.
          3. **접근성**: 이미지 `alt`와 버튼 `aria-label`을 전부 점검해 채웠고, 웹 접근성 점수도 개선했습니다.
    - title: 사용자 피드백 반영
      content: |
          **결과**
          - 실사용자 200명 이상
          - 피드백 37건 접수, 기능 개선에 반영
          
          개발자 도구로는 보이지 않던 UX 불편이 사용자 피드백으로 드러났고, 이를 바로 고쳐 배포했습니다.
  links: 
    demo: "https://parksubeom.github.io/Ani_School/"
    github: "https://github.com/parksubeom/Ani_School"
    notion: null
---
