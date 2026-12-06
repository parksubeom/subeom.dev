---
name: subeom.dev
description: 프론트엔드 개발자 박수범의 블로그 겸 포트폴리오. 주장보다 기록이 먼저 보이는 화면.
colors:
  background: "hsl(0 0% 98%)"
  foreground: "hsl(240 10% 3.9%)"
  card: "hsl(0 0% 100%)"
  primary: "hsl(173 58% 39%)"
  primary-text: "hsl(173 58% 28%)"
  primary-foreground: "hsl(0 0% 98%)"
  muted: "hsl(240 4.8% 95.9%)"
  muted-foreground: "hsl(240 3.8% 35%)"
  border: "hsl(240 5.9% 90%)"
  destructive: "hsl(0 84.2% 60.2%)"
  background-dark: "hsl(240 5% 13%)"
  foreground-dark: "hsl(0 0% 98%)"
  card-dark: "hsl(240 4% 16%)"
  primary-dark: "hsl(168 56% 70%)"
  primary-foreground-dark: "hsl(240 5% 13%)"
  muted-foreground-dark: "hsl(240 5% 70%)"
  border-dark: "hsl(240 4% 20%)"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.11
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.33
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  lead:
    fontFamily: "Geist, ui-sans-serif, system-ui"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
  mono:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
rounded:
  sm: "8px"
  md: "10px"
  lg: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  "1": "4px"
  "2": "8px"
  "4": "16px"
  "6": "24px"
  "8": "32px"
  "12": "48px"
  "20": "80px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "40px"
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "40px"
  button-ghost:
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "40px"
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
    height: "40px"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "24px"
  chip-neutral:
    textColor: "{colors.foreground}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  nav-link:
    textColor: "{colors.muted-foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "4px 8px"
  nav-link-active:
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
---

# Design System: subeom.dev

## Overview

**Creative North Star: "실험 노트"**

이 사이트는 잰 것과 틀린 것까지 적어 두는 실험 노트처럼 보여야 합니다. 화면의 주인공은 글, 날짜, 수치이고, 꾸밈은 그 뒤로 물러납니다. 차갑지 않은 회색 바탕 위에 한 칸짜리 본문이 놓이고, 색은 기록 청록 하나만 표시용으로 씁니다. 밀도는 낮지 않지만 여백이 넉넉해서 읽는 속도를 방해하지 않습니다.

담백하고 정돈된 화면을 기본으로 합니다. 깊이는 평면이 기본이고 hover·포커스 같은 상태에만 반응합니다. 컴포넌트는 절제되고 정밀해야 합니다. 가는 테두리, 작은 상태 변화, 내용보다 눈에 띄지 않는 생김새입니다.

라이트와 다크 두 테마를 모두 지원하며, `.dark` 클래스로 바뀝니다. 기본값은 시스템 설정을 따릅니다. 토큰의 원본은 `src/app/globals.css` 의 HSL 변수이고 Tailwind 가 `hsl(var(--token))` 으로 읽습니다.

**Key Characteristics:**
- 본문은 768px 한 칸, 모든 화면이 같은 폭을 공유한다
- 강조색은 기록 청록 하나, 표시하는 데에만 쓴다
- 평면이 기본, 상태에만 그림자나 고리가 생긴다
- 서체는 Geist 하나, 위계는 크기와 굵기로만 만든다
- 수치는 고정폭 숫자(tabular)로 굵게 적는다

## Colors

차분한 무채색 바탕에 기록 청록 하나를 표시용으로 얹은 팔레트입니다.

### Primary
- **기록 청록** (라이트 #2A9D90, 다크 #88DDCC): 실험 노트에 표시하는 펜 색. 연도, 현재 위치(활성 메뉴 밑줄), 상태(타임라인의 hover·포커스 점), 주 버튼, 선택 영역(30% 투명)에 씁니다.
- **기록 청록, 작은 글자용** (라이트 #1E7167): 같은 색상에서 명도만 낮춘 값. 라이트 테마에서 기록 청록 #2A9D90 은 배경 대비 3.2:1 이라 14px 이하 글자에는 이 값을 씁니다(약 5.6:1). 다크 테마에서는 #88DDCC 를 그대로 씁니다.

### Neutral
- **노트 바탕** (라이트 #FAFAFA, 다크 #202023): 페이지 배경. 다크는 순흑이 아닌 따뜻한 짙은 회색입니다.
- **먹색** (라이트 #09090B, 다크 #FAFAFA): 본문과 제목.
- **연필 회색** (라이트 #56565D, 다크 #AFAFB6): 기간, 소속, 설명 같은 보조 글자. 두 테마 모두 WCAG AA 4.5:1 을 맞추도록 명도를 조정해 둔 값입니다.
- **종이 카드** (라이트 #FFFFFF, 다크 #27272A): 카드와 팝오버 면.
- **안개 회색** (라이트 #F4F4F5): muted 면, 탭 목록 바탕.
- **괘선** (라이트 #E4E4E7, 다크 #313135): 테두리, 구분선, 타임라인 축.
- **경고 빨강** (#EF4444): 삭제·오류 버튼에만.

### 남아 있는 것 (새 화면에 쓰지 않음)
- 다크 테마의 `--accent` 는 분홍(#FF66B8)이라, ghost·outline 버튼의 hover 배경이 다크에서 분홍이 됩니다.
- 로고 오른쪽 위의 보라 점(`purple-500`)이 깜빡입니다. Badge 의 `purple` 변형도 같은 보라를 씁니다.
- 둘 다 코드에 남아 있는 사실로만 기록합니다. 새 화면에서는 쓰지 않습니다.

### Named Rules
**The Record Pen Rule.** 기록 청록은 표시하는 펜입니다. 연도, 현재 위치, 상태, 주 동작에만 쓰고 넓은 면을 칠하지 않습니다.

**The Small Text Contrast Rule.** 라이트 테마에서 14px 이하의 청록 글자는 #1E7167 로 씁니다. #2A9D90 은 큰 글자(24px 이상, 또는 18.66px 이상 굵게)에만 씁니다.

## Typography

**Display Font:** Geist (로컬 가변 폰트, `src/app/fonts/GeistVF.woff`)
**Body Font:** Geist
**Label/Mono Font:** Geist Mono (코드와 측정값)

**Character:** 서체는 하나만 씁니다. 실험 노트의 손글씨처럼 고르게, 위계는 크기와 굵기만으로 만듭니다. 한글은 시스템 고딕으로 대체되어 표시됩니다.

### Hierarchy
- **Display** (700, 1.875rem → 2.25rem, 1.375 → 1.25, 자간 -0.025em): 홈 첫 화면의 소개 문장. 크기는 Headline 과 같고, 두세 줄로 접히는 문장이라 줄 간격을 더 둡니다. `text-balance` 로 줄 길이를 고르고, 한 구("함께 놓고")는 줄이 그 사이에서 갈리지 않게 묶습니다. "사용자 경험"과 "서비스의 목표"에는 형광펜(Pen Mark)을 긋습니다.
- **Headline** (700, 2.25rem, 1.11, 자간 -0.025em): 각 페이지의 h1(Portfolio, Blog 등).
- **Title** (700, 1.5rem~1.25rem, 자간 -0.025em): 섹션 h2, 타임라인 항목 제목(1.25rem). 포트폴리오의 연도 숫자는 1.875rem 기록 청록입니다.
- **Body** (400, 1rem, 1.5): 본문. 글은 `@tailwindcss/typography` 의 prose 로 조판합니다.
- **Lead** (400, 1.125rem, 1.625, 연필 회색): 페이지 제목 아래 한두 줄 설명. 최대 폭 42rem.
- **Label** (500, 0.875rem): 메뉴, 메타 정보, 버튼 글자. 더 작은 정보는 0.75rem.

### Named Rules
**The Tabular Figures Rule.** 기록의 수치(10.1초 → 0.56초, 18,567회, 날짜)는 고정폭 숫자(`tabular-nums`)로 굵게 적습니다. 숫자가 줄을 맞춰야 비교가 됩니다.

**The One Face Rule.** 제목용 서체를 따로 들이지 않습니다. 강조는 굵기와 크기로 합니다.

**The Keep-All Rule.** 한글이 낱말 중간에서 줄이 갈리지 않도록 페이지 컨테이너에 `break-keep`(`word-break: keep-all`)을 둡니다. 메인, 소개, 포트폴리오, 포트폴리오 상세에 적용되어 있습니다. 그래도 어색하게 갈리는 짧은 구("해 왔고", "그 과정을")는 `whitespace-nowrap` 으로 묶습니다.

## Layout

본문은 가운데 정렬된 한 칸(최대 768px, `max-w-3xl`)입니다. 헤더도 같은 폭을 써서 로고와 본문의 왼쪽 끝이 맞습니다. 푸터만 1280px 까지 넓게 씁니다. 좁은 화면에서는 좌우 24px 여백을 두고, 768px 이상에서는 칸 자체가 여백이 됩니다.

간격은 4px 단위입니다. 묶음 안은 8~16px, 묶음 사이는 40~48px, 페이지의 큰 덩어리 사이는 80px 을 씁니다. 제목 위 여백이 제목 아래 여백보다 큽니다.

배경에는 24px 간격의 점 격자가 고정되어 있습니다. 먹색 5% 불투명도이고, 가운데에서 바깥으로 갈수록 흐려집니다. 노트 종이의 모눈 역할을 합니다.

브레이크포인트는 Tailwind 기본값을 씁니다(640 / 768 / 1024 / 1280px).

### Named Rules
**The 768 Column Rule.** 모든 화면은 768px 한 칸 안에서 해결합니다. 넓은 화면에서 칸을 늘리지 않고 여백으로 둡니다.

## Elevation & Depth

평면이 기본입니다. 면은 괘선과 바탕색 차이로 구분하고, 그림자는 상태에 대한 반응으로만 나타납니다. 카드에는 아주 옅은 그림자가 남아 있습니다.

### Shadow Vocabulary
- **카드 휴지 상태** (`box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05)`): shadcn 기본 카드. 거의 보이지 않는 경계 보강용.
- **상태 고리** (`box-shadow: 0 0 0 3px hsl(var(--background)), 0 0 0 5px hsl(var(--primary))`): 타임라인 점의 hover·포커스. 바탕색 간격을 둔 청록 고리입니다.
- **예전 홈 프로젝트 카드 hover** (`shadow-xl` + 청록 10% 그림자, 8px 떠오름): 개편 전 홈의 효과. 지금 홈은 쓰지 않고(`src/widgets/home/ui/featured-projects.tsx` 등 예전 위젯이 코드에만 남아 있음), 새 화면에서도 쓰지 않습니다. 예전 첫 화면의 흐린 청록·파랑 빛 번짐도 같습니다.

### Named Rules
**The Flat-By-Default Rule.** 면은 쉬는 동안 평평합니다. 그림자와 고리는 hover, 포커스 같은 상태에서만 나타납니다.

## Shapes

모서리는 부드럽게 둥급니다. 기본 반지름은 12px(`--radius`)이고 버튼·입력창은 10px, 작은 요소는 8px 입니다. 태그와 칩, 타임라인의 점은 완전한 원형입니다. 테두리는 1px 괘선 하나로 그리고, 한쪽 변에만 굵은 띠를 두르지 않습니다. 타임라인의 축은 2px 세로선입니다.

## Components

### Buttons
절제된 직사각형. 내용보다 눈에 띄지 않습니다.
- **Shape:** 부드럽게 둥근 모서리 (10px), 높이 40px
- **Primary:** 기록 청록 바탕에 밝은 글자, 좌우 16px. hover 에서 바탕이 90% 로 옅어집니다.
- **Outline / Ghost:** 괘선 테두리(outline) 또는 테두리 없이(ghost), hover 에서 안개 회색 바탕.
- **Focus:** 2px 청록 고리, 2px 간격.
- **Disabled:** 60% 불투명, 연필 회색 글자.

### Chips
- **Style:** 원형 모서리, 1px 괘선, 먹색 80% 글자, 0.75rem. 포트폴리오 상세의 사용 기술 목록에 씁니다.
- **남아 있는 것:** 공용 Badge 의 `brand` 변형(청록 15% 바탕 + 청록 글자)은 대비가 2.7:1 이라 새 화면에서는 쓰지 않습니다.

### Cards / Containers
- **Corner Style:** 12px
- **Background:** 종이 카드색
- **Shadow Strategy:** 카드 휴지 상태 그림자 (Elevation 참고)
- **Border:** 1px 괘선
- **Internal Padding:** 24px

### Inputs / Fields
- **Style:** 1px 괘선, 노트 바탕, 10px 모서리, 높이 40px
- **Focus:** 2px 청록 고리, 2px 간격
- **Disabled:** 50% 불투명, 금지 커서

### Navigation
- **Style:** 0.875rem 500, 쉬는 상태는 연필 회색, 현재 페이지는 먹색.
- **Active:** 헤더 아래 경계선에 2px 기록 청록 밑줄이 붙고, 페이지를 옮기면 스프링(강성 350, 감쇠 30)으로 따라 움직입니다. 하위 경로(`/portfolio/[id]`, `/blog/[slug]`)에서도 상위 메뉴가 켜지고 `aria-current="page"` 가 붙습니다.
- **Mobile:** 햄버거 메뉴로 여는 시트. 현재 페이지는 굵게, 옅은 바탕.

### Timeline (포트폴리오)
실험 노트의 연도별 기록. 이 사이트에서 가장 노트다운 컴포넌트입니다.
- 2px 괘선 축 하나가 모든 연도를 끊지 않고 관통합니다. 연도는 축 왼쪽에 기록 청록 1.875rem 굵은 숫자로 섭니다(좁은 화면에서는 항목 위).
- 항목 점: 회사 일은 먹색, 개인 작업은 기록 청록, 그 밖의 작업은 속이 빈 점.
- 항목 순서: 제목(+ 수상), 소속·기간(0.875rem 연필 회색), 무엇인지 한 줄(1rem, 먹색 85%, `summary`), 대표 수치(굵은 값 + 연필 회색 설명). 제목만으로는 무엇을 만든 일인지 알 수 없어서 한 줄을 둡니다. 문구는 그 문서의 description 에서 뽑은 명사형이고, 끝의 짧은 낱말은 줄 끝에서 홀로 떨어지지 않게 줄바꿈 없는 공백으로 묶습니다.
- hover·포커스 하면 점이 갈래와 상관없이 기록 청록으로 채워지고 상태 고리가 둘러지며, 제목 끝 화살표가 2px 밀립니다. 전환은 150ms, `prefers-reduced-motion` 이면 전환하지 않습니다.
- 항목 전체가 상세 페이지로 가는 링크이고, 포커스는 outline 으로 그립니다(점 격자 배경 위에서 이음매가 생기지 않음).
- 점을 보여 주는 화면에는 점 색의 뜻을 적은 한 줄(`KindLegend`)을 함께 둡니다. 메인의 "대표 작업"은 연도 없이 축 하나만 쓰고(`TimelineAxisList`), 보이는 항목에 있는 갈래만 적습니다. 메인에서는 회사 이름을 쓰지 않습니다.

### Evidence Link (문장 속 근거 링크)
주장 속 낱말을 그 주장을 뒷받침하는 글이나 작업으로 바로 잇습니다. 메인 첫 화면 핵심 역량의 본문("슬라이드 전환 멈춤", "코드 세 곳", "접근성 준수율", "VS Code 확장" 등)이 이 방식입니다. 밑줄은 짧은 명사구에만 긋고, 수치가 있으면 밑줄 밖에 둡니다.
- 글자는 문장과 같은 크기, 먹색. 밑줄은 2px 괘선색, 4px 아래. hover 에서 밑줄이 기록 청록으로 바뀝니다(150ms).
- 문장 끝에 붙는 독립 링크("그 판단을 적은 글")는 굵기 500, 작은 글자용 청록.

### Record Row (날짜 칸 행)
소개 페이지의 경력·수상·교육 행. 한 장짜리 이력서처럼 읽힙니다.
- 왼쪽 6.5rem 날짜 칸(포트폴리오 연도 칸과 같은 폭), 오른쪽 내용 칸. 640px 미만에서는 날짜가 내용 위로 올라갑니다.
- 기간은 "시작 ~" 과 "끝" 두 줄로 고정해 "재직 중"이 쪼개지지 않게 합니다. 고정폭 숫자, 0.875rem 연필 회색.
- 회사 이름 1.125rem 굵게 + 역할 1rem 연필 회색, 핵심 세 줄(1rem, 작은 회색 점), 마지막에 상세 링크("과정과 근거 보기 →", 작은 글자용 청록). 행 사이는 괘선.

### Practice Row (근거가 붙은 줄)
"일하는 방식"처럼 습관을 적는 줄. 줄마다 그 일을 실제로 한 기록을 붙입니다.
- 첫 줄: 습관 문장(1rem, 500). 바로 아래: 근거 글 제목(0.875rem 연필 회색, 괘선색 밑줄). 한 줄 끝에 붙이면 긴 제목이 문장을 밀어내므로 두 줄로 쌓습니다.
- 화살표는 제목의 마지막 낱말과 묶습니다(`TitleWithArrow`, `src/shared/ui/title-with-arrow.tsx`). 좁은 화면에서도 화살표가 줄 끝으로 떨어지지 않습니다.
- hover·포커스에서 글자가 먹색, 밑줄이 기록 청록이 되고 화살표가 2px 밀립니다. 목록 아래 테두리는 두지 않습니다(다음 섹션의 위 괘선과 겹침).

### Strength List (핵심 역량)
메인 첫 문장 아래의 "핵심 역량" 네 갈래(`src/widgets/home/ui/home-intro.tsx`). 사용자가 참고로 준 구성(역량마다 제목과 두 문장)을 따랐습니다.
- 묶음 제목 "핵심 역량"은 1rem 600 연필 회색. 청록 고정폭 라벨로 만들지 않습니다.
- 640px 이상에서 2열, 그 아래에서 1열. 칸 사이 가로 40px, 세로 28px. 카드 테두리나 바탕 없이 글만 둡니다.
- 항목: 제목(1.125rem 700) 왼쪽에 20px 선 아이콘(작은 글자용 청록), 그 아래 두 문장(1rem 연필 회색). 첫 문장은 평소 하는 일, 둘째 문장은 그 결과나 수치입니다.
- 본문의 근거 링크는 Evidence Link 방식이고, 링크 안의 짧은 구는 줄 끝에서 갈리지 않게 줄바꿈 없는 공백으로 묶습니다.
- 네 갈래는 이력서 소개의 네 줄(성능, 서버와 화면 상태, 웹 접근성, AI 코딩 도구)과 같고, 수치마다 근거 위치를 파일 주석에 적습니다.

### Pen Mark (형광펜)
메인 첫 문장의 두 낱말 아래에 기록 청록 28% 띠(글자 높이의 0.32em, 아래쪽 88% 위치)를 왼쪽에서 오른쪽으로 긋습니다(`.pen-mark`, `src/app/globals.css`). 700ms, 두 번째 낱말은 300ms 늦게. 줄이 바뀌어도 띠가 줄마다 이어집니다(`box-decoration-break: clone`). 움직임 줄이기 설정이면 그어진 상태로 바로 보입니다. 실험 노트에서 중요한 말에 펜으로 표시하는 것과 같아, The Record Pen Rule 의 "표시"에 해당합니다.

### Hero Grid (반응하는 점 격자)
메인 첫 화면 뒤의 배경 점 격자가 반응합니다(`src/widgets/home/ui/hero-grid.tsx`). 화면에 고정된 캔버스가 배경(body::before)과 같은 24px 칸 가운데에 점을 찍어, 배경 점이 그 자리에서 기록 청록으로 차오르는 것처럼 보입니다.
- 처음 열 때 청록 띠가 소개 영역을 왼쪽에서 오른쪽으로 비스듬히 한 번 지나갑니다(1.5초).
- 마우스·펜 포인터 주변 170px 의 점이 커지고(반지름 1px → 최대 3px) 청록으로 물듭니다. 들어오고 나갈 때 서서히 차고 빠집니다.
- 누르거나 탭하면 그 자리에서 고리가 퍼집니다(1.1초). 터치 화면에서는 이것이 주된 반응입니다.
- 소개 칸 바깥으로 260px 가면 효과가 사라지고, 소개 영역 위아래로만 그립니다.
- 효과가 없으면 그리기를 멈추고, 소개 영역이 화면 밖이면 그리지 않습니다. 움직임 줄이기 설정이면 아무것도 그리지 않습니다. 캔버스는 `aria-hidden`, `pointer-events: none` 이라 읽기와 조작을 막지 않습니다.

### Save Trace (구간 측정 막대, 지금 화면에 쓰지 않음)
한때 메인에 두었던 "캔버스 저장 측정". 사용자가 메인에서 캔버스 이야기를 빼기로 해(2026-12-06) 내렸고, 파일만 남아 있습니다. 개발자 도구 Performance 패널처럼 한 번의 저장을 시간축 위 구간으로 펼칩니다(`src/widgets/home/ui/save-trace.tsx`). 수치는 모두 canvas-save 글의 실측값이고, 출처는 파일 주석에 적습니다.
- 행은 "전", "후" 두 줄. 왼쪽 1.75rem 이름 칸, 가운데 막대, 오른쪽 3.75rem 합계 칸(고정폭 숫자, 굵게).
- 구간: 캡처는 화면을 붙잡는 긴 작업이라 먹색 빗금(long task 표시), 업로드와 저장 API 는 연필 회색 35%. 구간 사이는 카드색 2px 틈.
- 두 캔버스(3D 교구 9개, 단순 2D)가 같은 시간축(0~10.1초)을 씁니다. 바꿔 보면 "전" 막대만 크게 줄어, 바꾸기 전 캡처가 교구 수에 따라 늘었고 바꾼 뒤에는 거의 같다는 점이 보입니다.
- "실제 속도로 재생"을 누르면 기록 청록 세로선이 실제 걸린 시간 그대로 지나가고, 막대는 지난 시간만큼만 보입니다. 정적인 상태가 기본이고 자동 재생하지 않습니다. `prefers-reduced-motion` 이면 재생 단추를 두지 않습니다.
- 막대 그림은 `aria-hidden`, 같은 수치를 sr-only 표로 읽히고, 재생이 끝나면 `role="status"` 로 알립니다.
- 글에 따로 적히지 않은 값(바꾼 뒤의 업로드와 저장 API)은 폭으로만 그리고 숫자를 적지 않습니다.

## Do's and Don'ts

### Do:
- **Do** 수치를 고정폭 숫자로 굵게 적고, 무엇을 잰 수치인지 바로 옆에 연필 회색으로 붙인다.
- **Do** 라이트 테마의 14px 이하 청록 글자에 #1E7167 을 쓴다.
- **Do** 새 화면도 768px 한 칸 안에 둔다.
- **Do** 상태 변화는 150ms 전환 하나로 끝내고 `prefers-reduced-motion` 을 지킨다.
- **Do** 포커스 표시를 outline 으로 그려 점 격자 배경 위에서도 깨끗하게 보이게 한다.
- **Do** 주장을 적으면 그 주장을 뒷받침하는 글이나 작업으로 링크한다. 링크할 근거가 없는 문장은 싣지 않는다.
- **Do** 기간 범위는 "2024.09 ~ 2026.02"처럼 물결표로 적는다.

### Don't:
- **Don't** 대시(—, –)를 어떤 문구에도 쓰지 않는다. 쉼표, 마침표, 괄호로 다시 쓴다. 글쓰기 규칙 전체는 PRODUCT.md의 Brand Commitments.
- **Don't** 기록 청록으로 넓은 면을 칠하지 않는다.
- **Don't** 다크 테마의 분홍 강조색과 보라 점을 새 화면에 쓰지 않는다.
- **Don't** 쉬는 상태의 면에 그림자를 더하지 않는다. 그림자와 고리는 상태에만.
- **Don't** 제목용 서체를 따로 들이지 않는다.
- **Don't** 12px 짜리 청록 고정폭 라벨을 제목 위에 얹지 않는다. 라이트 테마에서 대비가 기준에 못 미친다.
