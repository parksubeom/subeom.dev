"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/shared/ui/card";
import { LIVE_STATS } from "@/shared/config/stats";

const fmt = (n: number) => n.toLocaleString("en-US");

// 시그니처 정체성 — "어떤 사람이 무엇을 만드나"
const LENSES = [
  {
    title: "AI 도구로 페인 포인트를 풉니다.",
    body: `Claude Code Skills Panel — 누적 ${fmt(
      LIVE_STATS.extensionDownloads,
    )} 다운로드(Open VSX ${fmt(LIVE_STATS.openVsxDownloads)} + VS Code Marketplace ${fmt(
      LIVE_STATS.vscodeMarketplaceDownloads,
    )}) · 평점 5.0. npm 패키지(bumpist-code · claude-distill) 주간 합산 ${fmt(
      LIVE_STATS.npmWeeklyDownloads,
    )} 다운로드. bumpist-code 는 npx 한 줄로 Vue·React·Next.js 에 표준 컨벤션·디자인·Claude Code 스킬 14종을 세팅하는 프론트엔드 표준 배포 CLI 예요. 본인 페인 포인트에서 시작해 LLM 비용을 4단 게이트로 약 90% 절감하는 모델까지 직접 설계합니다.`,
  },
  {
    title: "구조와 의미를 먼저 봅니다.",
    body: "1년 6개월 동안 한국예탁결제원·CJ 그룹·저축은행중앙회·신협 등의 웹 접근성을 WCAG 2.2/3.0 기준으로 진단하고 개선했어요. SEO 와 접근성이 결국 같은 구조를 본다는 걸 그때 익혔고, vercel.app 도메인으로 구글 '개발자 박수범' 검색 상위 노출까지 만들었습니다.",
  },
  {
    title: '"대충 비슷한 답" 이 안 통하는 곳에서 일합니다.',
    body: "에듀테크 콘텐츠 뷰어/리포트 도메인에서 SSOT 정착 · FSD 레이어 위반 자체 발견·교정 · 6개월 누적 latent bug 동시 해소. 숫자 하나·좌표 한 칸 차이가 사용자 경험을 바꾸는 정밀 도메인입니다.",
  },
];

// 자기 주장 — 사고 방식
const BELIEFS = [
  "혼자 잘 쓰는 것보다, 팀이 같이 쓰게 만드는 게 오래 갑니다.",
  "기능보다 메트릭의 정의가 먼저예요.",
  "허허벌판과 미로 — 같은 도구도 환경에 따라 정반대로 씁니다.",
  "SEO 와 접근성은 결국 같은 구조를 봅니다.",
  "비용 모델 없는 LLM 협업은 지속 불가능합니다.",
];

// 경력 데이터 (최신순) — 이력서(2026-12)와 같은 내용. 이력서에 없는 항목은 각 목록 뒤쪽에 둔다
const experiences = [
  {
    id: 0,
    company: "(주)코드넛",
    role: "프론트엔드 개발 · MathCanvas",
    period: "2026.03 - 재직 중",
    description:
      "교사 화면을 학생 화면에 실시간으로 띄우고, 학생 풀이를 기록해 다시 보여 주는 수업 도구 MathCanvas(2026.09 오픈). Vue 3 · TypeScript · Pinia · Three.js(WebGL) · Vitest · Playwright. 신규 기능 5건과 리디자인 5건을 출시하고 회귀 테스트 작성 (Vitest 테스트 5,000개 이상 상시 실행).",
    achievements: [
      "서버 응답과 다른 판정 수정 — 서버의 채점·열람·시간 값을 추측 코드 3건이 덮어써 학생 7명 전원이 '활동 있음'으로 잘못 판정되던 문제를 실제 응답으로 확인하고, '해당 없음' 상태를 화면에 추가해 오픈 전에 수정. 일정상 폴백을 두자는 의견에는 이 3건을 근거로 값을 지어내는 폴백부터 걷자고 제안",
      "리포트 숫자 오류 정리 — 6개월간 쌓여 있던 응답 형태 불일치, 채점 결과 직렬화 누락, 요약과 상세 화면의 정답률 불일치를 고치고, 리포트 데이터를 한 곳에서만 가져오도록 정리",
      "시안과 다른 화면 5건 원인 추적 — 오픈 직후 이틀간 받은 지적 5건의 원인을 그림 파일, 색 규칙, 기존 코드에서 찾아 고치고, 서버 쪽 원인은 재현 결과를 정리해 전달",
      "저장·화면 전환·기록 용량 개선 — 구간별로 재서 병목을 찾아 저장을 10.1초에서 0.56초로, 슬라이드 전환 멈춤을 2.8초에서 0.3초로 줄이고, 변경분만 저장해 조작 기록을 3,755KB에서 9.3KB로 축소",
      "AI 코드 감사 검증 — 감사 결과를 직접 다시 재서 우선순위를 정하고, 입력 1회 처리를 15.67ms에서 0.03ms로 단축",
      "망 분리 저장소 간 코드 이관 자동화(Claude Code 스킬로 만들어 팀에 배포) — 회차마다 10분 남짓 걸리던 수작업을 요청 한 문장으로 바꾸고 커밋 이력은 그대로 유지. 16.6MB짜리 패치가 경고 없이 만들어진 뒤 커밋 수·기간·용량 임계 검사를 넣어 사전 차단",
      "3D 렌더링 '변경 시에만 렌더' 모델 전환 — 인터랙션 13fps → 51fps(약 4×), 정지 시 오버헤드 0",
      "브라우저 GPU 3D 캔버스 통합(창당 9개 → 1개 공유) — 학생 화면 백지 이슈 해소",
      "학생 풀이 재생 인프라 양방향 최적화 — forward 는 teardown 생략 + delta 적용, backward 는 history undo 역적용으로 슬라이더 seek 시 DOM 전체 재구성 비용 제거",
      "Figma 디자인 시스템 정합화 다수 — 리포트 목록·진행률 3-state 프로그래스바·빈 상태 variant·정답 확인 버튼 통일",
    ],
  },
  {
    id: 1,
    company: "(주)에스앤씨랩",
    role: "연구원 · 웹 접근성 진단과 개선안 구현",
    period: "2024.07 - 2026.02",
    description:
      "WCAG 2.2·3.0 기준으로 웹 접근성을 진단하고 개선안을 구현. React · TypeScript · NVDA · VoiceOver · 키보드 수동 진단.",
    achievements: [
      "한국예탁결제원 — Swiper, 캘린더 등 외부 라이브러리의 ARIA 누락과 초점 순서 오류를 라이브러리 교체 없이 ref와 useEffect로 고쳐 WCAG AA 기준 충족",
      "CJ 그룹 — 쇼핑몰과 콘텐츠 플랫폼의 반복 오류 패턴을 분석해 ARIA를 내장한 공통 UI 컴포넌트를 제안하고, 수정 우선순위를 나눠 전달해 준수율 81%에서 96% 달성에 기여 (인증 기준 95% 이상)",
      "저축은행중앙회, 신협 — 품질인증(WA) 심사에 맞춘 개발사 가이드라인으로 1차 통과율 95%, 평균 재진단 2.5회에서 0~1회로 줄이고, 비개발 직군 교육으로 질의 메일 40% 감소",
    ],
  },
  {
    id: 2,
    company: "널리소프트",
    role: "문제해결팀 사원 · 세무·회계 서비스 SSEM 운영사",
    period: "2024.03 - 2024.07",
    description:
      "SSEM 홈페이지 리뉴얼(자체 프레임워크 제이넛, JavaScript)과 운영 반영 백오피스·React 이관(SVN API, React).",
    achievements: [
      "반응형 개편 — 데스크톱 전용이던 홈페이지를 360~2580px 반응형으로 바꾸고 공통 컴포넌트를 10개 이상 설계해, PC 프로그램 다운로드 13%, 앱 다운로드 8% 증가, CX팀 문의 감소",
      "배포 준비 자동화 — 엑셀 수기 작성과 셸 스크립트로 하던 운영 반영 요청을 SVN 커밋 목록에서 바로 만드는 화면으로 바꿔, 3일 걸리던 배포 준비를 즉시 반영으로 단축",
      "React 이관 — jQuery 레거시 화면을 React로 옮기고, 이관한 화면의 코드 줄 수 27% 감소",
      "자체 프레임워크 리팩토링 및 라이브러리화",
    ],
  },
];

const education = [
  {
    school: "항해 플러스",
    degree: "프론트엔드 7기 심화",
    period: "2025.10 - 2026.01",
    note: "Best Practice 5회 선정, 팀장 수료",
  },
  {
    school: "코드스테이츠",
    degree: "프론트엔드 43기",
    period: "2022.12 - 2023.06",
    note: "기수 1위 수료",
  },
  {
    school: "전남대학교",
    degree: "멀티미디어 전공",
    period: "2015.03 - 2024.08",
    note: "졸업",
  },
];

const awards = [
  {
    title: "2026 데이터+AI 혁신챌린지 데이터안심구역 경진대회 최우수상",
    period: "2026.12",
    note: "한국국토정보공사장상 · 과학기술정보통신부 주최 · 프로젝트: 언덕 위 우리동네",
  },
];

export function AboutPage() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h1 className="text-4xl font-bold tracking-tight">About Me</h1>
          <div className="space-y-2">
            <p className="text-xl font-medium text-muted-foreground">
              Frontend Developer,{" "}
              <span className="text-foreground font-semibold">박수범</span>
            </p>
            <p className="text-sm text-muted-foreground">
              Seoul · Available for work · 팀의 개발 문화를 함께 만듭니다
            </p>
          </div>
        </motion.div>

        {/* Intro Hook — 시그니처 한 단락 */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="pl-6 border-l-4 border-primary/40 text-base md:text-lg text-foreground/90 leading-[1.85] py-2 break-keep"
        >
          혼자 잘 쓰던 방식을 팀이 같이 쓰도록 만드는 걸 좋아합니다.
          <br className="hidden sm:inline" /> 프로젝트마다 흩어지던 규약·스킬을
          공용 레포로 묶어 팀에 전파하고, 문서 표준화를 회의 안건으로 올려 팀
          합의로 정착시켰어요. 반복되는 판단은 AI 로 굳혀 다시 헤매지 않게
          합니다.
          <br className="hidden sm:inline" /> 그 과정에서 제가 답답해하던 문제가
          곧 다음 도구의 개발 동기가 됩니다 — Skills Panel · claude-distill ·
          bumpist-code 모두 그렇게 나왔고, 모르는 사람들에게 닿는 사이클을
          좋아합니다.
        </motion.blockquote>
      </section>

      {/* What I Build For — 3 lenses */}
      <section className="space-y-8">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl font-bold tracking-tight"
        >
          What I Build For
        </motion.h2>

        <div className="grid gap-4 md:grid-cols-3">
          {LENSES.map((lens, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-border/60 bg-card/30 p-5 md:p-6 flex flex-col gap-3"
            >
              <div className="text-xs font-mono text-primary tracking-wider">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-base md:text-lg font-bold leading-snug break-keep">
                {lens.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed break-keep">
                {lens.body}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Beliefs — 짧은 자기 주장 */}
      <section className="space-y-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl font-bold tracking-tight"
        >
          자주 하는 생각
        </motion.h2>

        <ul className="grid gap-3 md:grid-cols-2">
          {BELIEFS.map((b, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06 }}
              className="rounded-xl border border-border/50 bg-card/30 px-4 py-3 text-sm md:text-base text-foreground/85 leading-relaxed break-keep flex items-start gap-3"
            >
              <span
                className="text-primary mt-0.5 shrink-0 font-bold"
                aria-hidden="true"
              >
                —
              </span>
              <span>{b}</span>
            </motion.li>
          ))}
        </ul>
      </section>

      {/* Experience Timeline */}
      <section className="space-y-8">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-2xl font-bold tracking-tight flex items-center gap-2"
        >
          <Briefcase className="w-6 h-6 text-primary" aria-hidden="true" />
          Experience
        </motion.h2>

        <div className="relative border-l border-border/50 ml-3 md:ml-6 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative pl-8 md:pl-12"
            >
              <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-background" />

              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                <h3 className="text-xl font-bold">{exp.company}</h3>
                <span className="text-sm font-mono text-muted-foreground">
                  {exp.period}
                </span>
              </div>
              <div className="text-base font-medium text-primary mb-3">
                {exp.role}
              </div>
              <p className="text-muted-foreground mb-4 break-keep">
                {exp.description}
              </p>

              <ul className="space-y-2">
                {exp.achievements.map((item, i) => (
                  <li
                    key={i}
                    className="text-sm text-muted-foreground flex items-start gap-2"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-border shrink-0" />
                    <span className="break-keep">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Awards */}
      <section className="space-y-8">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-2xl font-bold tracking-tight flex items-center gap-2"
        >
          <Award className="w-6 h-6 text-primary" aria-hidden="true" />
          Awards
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-2">
          {awards.map((award, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-card/30 border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg break-keep">
                    {award.title}
                  </CardTitle>
                  <CardDescription>{award.period}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground break-keep">
                    {award.note}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="space-y-8">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-2xl font-bold tracking-tight flex items-center gap-2"
        >
          <GraduationCap className="w-6 h-6 text-primary" aria-hidden="true" />
          Education
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-card/30 border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">{edu.school}</CardTitle>
                  <CardDescription>{edu.period}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="font-medium">{edu.degree}</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {edu.note}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
