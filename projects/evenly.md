---
title: "언덕 위 우리동네"
description: "지도앱이 평지를 가정해 언덕 동네의 이동 부담을 낮게 잡는다는 점을 문제로 정하고, 경사와 계단을 반영한 왕복 시간 지표로 이동편의시설 입지를 분석했습니다."
summary: "경사와 계단을 반영해 언덕 동네의 이동 부담을 다시 계산한 데이터 분석"
category: "Data"
kind: personal
award: "2026 데이터+AI 혁신챌린지 데이터안심구역 경진대회 최우수상"
period: "2026.09 ~ 2026.11"
status: "Completed"
tech_stack:
  - Python
  - NumPy
  - GDAL
  - QGIS
featured: false
start_date: 2026-09-01
end_date: 2026-11-30
metric:
  value: "건물 약 20만 3,400개"
  label: "서울 5개 구, 건물 단위로 약국 접근 시간 계산"
evidence: []
detailInfo:
  overview: |
    2026 데이터+AI 혁신챌린지 데이터안심구역 경진대회 일반 부문에서 최우수상(한국국토정보공사장상)을 받은 분석입니다. 과학기술정보통신부가 주최하고 한국데이터산업진흥원이 주관했습니다.
  period: "2026.09 ~ 2026.11"
  team: "1인 참가 (팀명 서울평평단)"
  role: "기획 · 데이터 처리 · 코드 · 발표"
  techStack:
    - Python (NumPy · GDAL)
    - QGIS
    - 다익스트라 경로 탐색 직접 구현
  sections:
    - title: "시상식"
      content: |
        2026년 12월 16일 「2026 데이터+AI 혁신 챌린지」 통합 시상식에서 상을 받았습니다.

        ![시상식 배너 앞에서 최우수상 상장과 꽃다발을 든 박수범](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/evenly/award-ceremony.jpg)

        ![데이터안심구역 부문 최우수상 시상 판넬과 한국국토정보공사 사장 명의의 상장](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/evenly/award-certificate.jpg)
    - title: "문제 정의"
      content: |
        지도앱은 평지를 가정해 언덕 동네 주민의 이동 부담을 낮게 잡습니다. 이걸 문제로 정하고, 경사·계단을 반영한 왕복 시간과 평지 대비 비율(언덕 부담 지수, HBI)을 지표로 설계했습니다.
    - title: "데이터"
      content: |
        - 한국국토정보공사 데이터안심구역의 미개방 지형·건물 자료와 공공데이터를 결합해 서울 5개 구 건물 약 **20만 3,400개**의 약국 접근 시간을 건물 단위로 계산했습니다.
        - 반출 규정에 맞춰 250m 격자·행정동 집계만 가지고 나왔습니다.
        - 안심구역은 머무를 수 있는 시간이 정해져 있어, 밖에서 공개 자료로 코드를 미리 돌려 두고 4회 방문하는 동안 안에서는 계산만 했습니다.
    - title: "검증"
      content: |
        - 같은 계단을 네 자료로 대조해 LX 자료가 서울시 공식 고저차와 1m 안쪽으로 맞음을 확인했습니다. 공개 지형 자료는 고저차를 절반으로 잡고 있었습니다.
        - 1m 자료로 다시 계산해도 순위상관 **0.991**이었고, 서울시 1단계 선정지 3곳 모두 모델 상위 3분의 1에 들었습니다.
    - title: "결과"
      content: |
        - 관악구에서 왕복 10분 넘게 늘어나는 건물 **874개**(0.9%)를 찾았고, 이 중 서울시 선정지 밖 은천동 두 곳에 284개·100개가 몰려 있음을 제시했습니다.
        - 봉천 선정지 엘리베이터는 휠체어 우회 거리를 509m에서 31m로 줄이고, 1억 원당 4.8개 건물에 혜택이 갑니다.
    - title: "담당자 화면 구상"
      content: |
        담당자가 쓸 화면을 발표용으로 그렸습니다. 실제로 만든 화면은 아닙니다.

        - 구를 고르면 후보 격자가 지도에 나옵니다.
        - 후보에 수직 엘리베이터를 놓아 보면 휠체어 우회 거리와 약국 수혜 건물 수가 바로 나옵니다.

        [![구를 고르면 지도에 후보 격자가 나오고, 후보에 수직 엘리베이터를 놓아 보면 휠체어 우회 거리와 약국 수혜 건물 수가 나오는 담당자 화면 예시](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/evenly/officer-screen.webp)](https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio/evenly/officer-screen.webp)
    - title: "한계 공개"
      content: |
        보행속도·내리막 부담·계단 등 가정을 바꿔 다시 계산한 민감도 표를 발표자료 부록에 공개했습니다.
  links:
    github: null
    demo: null
    notion: null
---
