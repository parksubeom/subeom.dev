---
version: 1
slug: "src-app-portfolio-page-tsx"
primary_target: "src/app/portfolio/page.tsx"
related_targets: ["src/app/portfolio/[id]/page.tsx"]
---

# /portfolio 포트폴리오 타임라인

## Scope and visitor mode

/portfolio 목록과 새 상세 경로 /portfolio/[id]. 모드: Experience(포트폴리오), 읽기 규율을 따른다. 사이트의 기존 시각 체계(Geist, teal primary, light/dark 토큰, 768px 본문 폭)를 그대로 물려받는 확장이다.

## Audience, job, proof, constraints

- 주 독자: 이력서 링크로 들어온 채용 담당자·팀 리더. 두 번째: 개발자.
- 할 일: 최근 작업과 크기를 보고, 두 번 안의 이동으로 근거 글에 닿는다.
- 근거: projects/*.md 원본, posts/*.md 글, src/shared/config/stats.ts. 회사 화면 캡처·후기 없음.
- 항목: 회사 일(MathCanvas, 에스앤씨랩, 널리소프트), 개인(언덕 위 우리동네, AI 개발 도구 3종, subeom.dev), 그 밖의 작업(언커버, 애니스쿨, 항해 아카이빙, A11yGym)은 시간축 안에 제목 한 줄로. 인턴은 소개 페이지와 맞춰 제외. 최신 글 섹션 제거.

## Direction contract

THESIS: 포트폴리오를 시간 위의 기록으로 둔다. 연도축 하나에 회사 일과 개인 프로젝트를 최신순으로 쌓고, 썸네일 카드 그리드·카테고리 필터·모달이라는 범주 기본값을 버린다.

OWN-WORLD: 사이트 그대로. Geist, 배경 #FAFAFA / #202023, primary teal #2A9D90 / #88DDCC(작은 글자는 라이트에서 hsl(173 58% 28%)), 가는 border 선. 2px 세로 축선, 연도는 primary 색 굵은 숫자, 항목 점은 회사=foreground, 개인=primary, 그 밖=속 빈 점. 수치는 tabular-nums 굵게.

STORY: 방문자는 지금 하는 일과 최근 결과(MathCanvas 오픈, 최우수상)를 먼저 보고, 수치 한 줄로 크기를 가늠한 뒤 항목을 눌러 상세에서 문제 → 접근 → 결과 → 근거 글로 간다.

FIRST VIEWPORT: h1 Portfolio와 한 줄 설명, 바로 아래 2026 연도 표지와 그해 항목(언덕 위 우리동네, MathCanvas, AI 개발 도구 3종)이 제목·소속과 기간·대표 수치 한 줄로 보인다. 항목 전체가 상세로 가는 링크다. 대표 인터랙션: 항목에 hover·focus 하면 축 위의 점이 갈래와 상관없이 primary 로 채워지며 간격 둔 고리가 둘러지고, 제목 옆 화살표가 2px 밀린다. 축은 모든 연도를 끊지 않고 한 줄로 관통한다. 연도는 축 왼쪽(좁은 화면에서는 항목 위)에 primary 숫자로 선다. 모션 문법: 정적이 기본, 상태 전환만 150ms, prefers-reduced-motion 이면 전환 없음.

FORM: 연도별 타임라인, 순위 목록 6번, seed:0ca55ab4b6b35b21

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved decisions

- 에스앤씨랩 입사일: 이력서 2024.09, 소개 페이지 2024.07. 포트폴리오는 2024.09로 쓰고 소개 페이지 정리는 사용자 확인 대기.
