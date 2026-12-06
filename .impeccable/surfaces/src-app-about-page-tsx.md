---
version: 1
slug: "src-app-about-page-tsx"
primary_target: "src/app/about/page.tsx"
related_targets: ["src/widgets/about/ui/about-page.tsx"]
---

# /about 소개

## Scope and visitor mode

소개(/about) 전체. 모드: Read. DESIGN.md("실험 노트")의 기존 시각 체계를 물려받는 화면 재구성이다.

## Audience, job, proof, constraints

- 주 독자: 채용 담당자·팀 리더. 두 번째: 개발자.
- 할 일: 누구인지, 어떻게 일하는지, 어디서 무엇을 했는지를 한 번에 읽고, 자세한 건 포트폴리오 상세로 간다.
- 근거: 이력서 원본(bumpist-resume/resume.data.js)과 posts/*.md. "일하는 방식"의 각 줄은 그 줄을 뒷받침하는 글로 링크한다. 근거 없는 주장(검색 상위 노출, 누적 latent bug 해소 등)은 싣지 않는다.
- 경력은 회사별 핵심 3줄 + 포트폴리오 상세 링크(사용자 결정). 에스앤씨랩 기간 2024.09 ~ 2026.02(사용자 확인). 인턴은 싣지 않는다(이전 사용자 결정).

## Direction contract

THESIS: 소개는 한 장짜리 이력서처럼 읽힌다. 날짜 칸과 내용 칸, 괘선으로 나눈 섹션, 주장마다 근거 링크. 카드, 번호 매긴 렌즈, 한쪽 띠 인용문, 스크롤에 맞춰 나타나는 애니메이션을 버린다.

OWN-WORLD: DESIGN.md 그대로. 노트 바탕, 먹색, 연필 회색, 기록 청록(라이트 작은 글자 #1E7167), Geist 하나, 괘선. 날짜 칸 6.5rem 은 포트폴리오 타임라인의 연도 칸과 같은 폭.

STORY: 독자는 소개 문단으로 누구인지 알고, 근거 글이 달린 여섯 줄로 어떻게 일하는지 확인하고, 회사별 세 줄로 무엇을 했는지 읽은 뒤 포트폴리오 상세로 간다. 수상과 교육이 마지막에 온다.

FIRST VIEWPORT: h1 About, 소개 문단(이름은 문단 첫 문장에 있어 연락 줄에서는 뺀다), 이메일·GitHub 한 줄, 이어서 "일하는 방식" 제목과 첫 줄들. 각 줄 바로 아래 줄에 근거 글 제목이 연필 회색 링크로 붙는다(768px 칸에서 한 줄 끝에 붙이면 긴 제목이 문장을 밀어내므로 두 줄로 쌓는다). 화살표는 제목의 마지막 낱말과 묶는다. 대표 인터랙션: 근거 링크에 hover·focus 하면 밑줄이 기록 청록으로 바뀌고 화살표가 2px 밀린다. 모션 문법: 정적, 상태 전환만 150ms, prefers-reduced-motion 이면 없음.

FORM: 한 장 이력서형, 순위 목록 4번, seed:41adf56afc197863

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved decisions

- 없음. 구조는 사용자가 위임해 근거(확정된 이력서와 같은 짜임, 포트폴리오 타임라인과의 중복 회피)로 골랐다.
- 사용자에게 보고할 것(승인 받지 않은 문구): 소개 문단, "일하는 방식" 여섯 줄. 경력 세 줄은 이력서 원본 문구를 옮긴 것이다.
