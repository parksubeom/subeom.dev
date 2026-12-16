---
title: "MathCanvas"
description: "교사 화면을 학생 화면에 실시간으로 띄우고, 학생이 푼 과정을 기록해 다시 보여 주는 초·중등 수학 수업 도구입니다. 2026년 9월에 서비스를 열었습니다."
summary: "교사 화면을 학생 화면에 실시간으로 띄우고, 학생이 푼 과정을 기록해 다시 보여 주는 수학 수업 서비스"
category: "Work"
kind: work
org: "(주)코드넛"
period: "2026.03 ~ 운영 중 · 2026.09 오픈"
status: "active"
tech_stack:
  - Vue 3
  - TypeScript
  - Pinia
  - Three.js
  - Vitest
  - Playwright
featured: false
start_date: 2026-03-01
end_date: null
metric:
  value: "10.1초 → 0.56초"
  label: "캔버스 저장 시간 (3D 교구 9개 기준)"
evidence:
  - canvas-save-10s-to-0.5s
  - slide-thumbnail-capture-2s-to-0.3s
  - when-to-keep-a-fallback
  - three-paths-to-a-blank-thumbnail
  - ai-found-22-bugs-worst-was-not-listed
  - the-cause-was-never-in-that-file
  - mathcanvas-history-compression
  - passing-tests-that-guarded-nothing
  - fixed-the-code-not-the-behavior
  - learning-hls-by-comparing
  - air-gapped-commit-sync
  - air-gapped-sync-wrong-base
detailInfo:
  overview: |
    교사가 3D 입체·저울·수직선 같은 교구로 캔버스를 꾸며 슬라이드로 발표하면 학생 화면에 실시간으로 미러링되고, 학생이 푼 과정은 기록돼 교사가 다시 재생해 볼 수 있습니다. 저는 캔버스 편집기와 학생용 뷰어를 맡았습니다.

    아래 수치는 모두 브라우저에서 직접 잰 값입니다. 회사 화면은 싣지 않고, 블로그에 공개한 범위까지만 적었습니다.
  period: "2026.03 ~ 운영 중"
  role: "캔버스 편집기 · 학생용 뷰어 · 풀이 기록 · 성능 · 테스트"
  techStack:
    - Vue 3
    - TypeScript
    - Pinia
    - Three.js (WebGL)
    - Vitest
    - Playwright
  sections:
    - title: "결과"
      content: |
        - 캔버스 저장 **10.1초 → 0.56초** (3D 교구 9개 기준). 구간별로 재 보니 시간의 95%가 화면 캡처였고 네트워크는 0.5초뿐이었습니다.
        - 슬라이드 전환 멈춤 **2.8초 → 0.3초**. 서버 렌더링을 요청했지만 용량과 비용 문제로 거절돼 프론트에서 풀었습니다.
        - 학생 풀이 기록 **3,755KB → 9.3KB** (3D 조작 20번 기준). 바뀐 값만 저장하고, 한 번도 쓰이지 않던 3D 데이터를 뺐습니다.
        - 3D 교구 **13fps → 51fps**, 발표 중 WebGL 컨텍스트 **18개 → 2개**. 브라우저 한도(16개)를 넘어 학생 화면이 꺼지던 문제를 렌더러 공유로 풀었습니다.
        - 지우개 이동 1회 처리 **15.67ms → 0.03ms**. AI 감사 목록에서 우선순위가 낮던 이 항목이 프레임 예산의 94%를 쓰고 있었습니다.
        - Vitest 테스트 약 **7,900건**을 상시 돌립니다 (2026.12.08 기준).
    - title: "서버 응답을 화면에 그대로"
      content: |
        서버는 채점 결과를 정답·오답·해당 없음(null) 세 값으로 보내는데, 화면에는 '해당 없음' 상태가 없어 폴백이 그 빈자리를 추측으로 메우고 있었습니다. null을 그대로 받을 상태를 만들었습니다. 같은 날 활동 여부·슬라이드 종류·열람 여부를 추측하던 코드 3종도 걷어냈습니다. 활동 여부는 실제 데이터를 찍어 보니 학생 7명 전원이 '활동 있음'으로 잘못 표시되고 있었고, 세 가지 모두 오픈 전에 드러났습니다.

        폴백을 두자는 쪽과 걷자는 쪽으로 팀 의견이 갈렸을 때 저는 걷자는 쪽이었습니다. 결론은 거짓 값을 만드는 폴백부터 걷는 것이었고, 서버가 곧 보내 주기로 한 값의 폴백에는 둔 이유와 걷을 시점을 주석으로 남기기로 했습니다. 응답 구조가 API 문서에 없던 부분은 문서화를 요청해 두었습니다.
    - title: "고친 것은 테스트로 고정"
      content: |
        고친 부분을 되돌려 테스트가 실제로 실패하는지 확인합니다. 새로 쓴 테스트 130건에 변이 43종을 돌려, 그대로 통과해 버린 1종을 찾아 테스트를 고쳤습니다. 데이터 유실 결함 5건은 고치기 전에 브라우저에서 숫자로 재현했습니다.
    - title: "사내 도구: 망 분리 저장소 코드 이관"
      content: |
        보안 정책으로 분리된 두 망 사이의 커밋 이관을 AI 코딩 도구의 스킬로 만들어, 회차당 10분 남짓 걸리던 수작업을 트리거 문장 하나로 줄였습니다. 기준점이 어긋나 16.6MB짜리 패치(정상 344KB)가 경고 없이 만들어진 뒤로 커밋 수·기간·용량 임계 검사를 넣었습니다.
  links:
    github: null
    demo: null
    notion: null
---
