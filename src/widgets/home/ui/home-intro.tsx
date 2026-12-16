import Link from "next/link";
import type { ReactNode } from "react";
import { Accessibility, Bot, Gauge, ShieldCheck, type LucideIcon } from "lucide-react";
import { PROFILE } from "@/shared/config/profile";
import { LIVE_STATS } from "@/shared/config/stats";
import { cn } from "@/shared/lib/utils";
import { ResumeLink } from "@/shared/ui/resume-link";
import { HeroGrid } from "./hero-grid";

/* 문장 속 링크. 주장마다 그 주장을 뒷받침하는 글이나 작업으로 이어진다. */
const evidenceLink =
  "text-foreground underline decoration-border decoration-2 underline-offset-4 transition-colors duration-150 hover:decoration-primary motion-reduce:transition-none " +
  "rounded-sm outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const plainLink =
  "font-medium text-[hsl(173_58%_28%)] dark:text-primary underline-offset-4 hover:underline " +
  "rounded-sm outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function Evidence({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={evidenceLink}>
      {children}
    </Link>
  );
}

/*
 * 핵심 역량. 역량마다 제목 하나와 두 문장(평소 하는 일, 그 결과)을 적는다(사용자가 참고로 준 구성).
 * 네 갈래는 이력서 소개(bumpist-resume resume.data.js about)의 네 줄과 같다. 수치와 사실의 근거:
 * 1. 성능: 소개 페이지 "일하는 방식"의 "느리다는 보고는 구간별로 재서 원인을 먼저 찾습니다",
 *    slide-thumbnail 글 제목(2.8초 → 0.3초), mathcanvas-history-compression 글 제목(3,755KB → 9.3KB).
 * 2. 서버와 화면: when-to-keep-a-fallback 글 "걷어낸 폴백 셋", "셋 다 오픈 전에 발견". 셋 중 하나는 걷지 않고 좁혔으므로
 *    "걷어냈다" 대신 "고쳤다"로 쓴다. 둘째 문장은 passing-tests-that-guarded-nothing 글 제목.
 * 3. 접근성: 이력서 소개 "웹 접근성 진단·개선 1년 6개월", projects/snclab.md description(금융·공공·대기업, WCAG,
 *    마크업과 상호작용 직접 구현)과 CJ 그룹 단락(81% → 96%, "기여"). 메인에는 회사 이름을 쓰지 않는다.
 * 4. AI 도구: 소개 페이지 "일하는 방식"의 스킬 문장, bumpist-code 글 제목(npx 한 줄),
 *    projects/claude-skills-panel.md description(슬래시 커맨드를 클릭으로 실행). 다운로드 수는 매일 갱신되는 stats.ts 값.
 */
const STRENGTHS: { icon: LucideIcon; title: string; body: ReactNode }[] = [
  {
    icon: Gauge,
    title: "측정으로 찾는 성능 개선",
    body: (
      <>
        느리다는 보고가 오면 구간별로 재서 원인부터 찾습니다.{" "}
        <Evidence href="/blog/slide-thumbnail-capture-2s-to-0.3s">슬라이드 전환 멈춤</Evidence>을 2.8초에서 0.3초로,{" "}
        <Evidence href="/blog/mathcanvas-history-compression">학생 조작 기록</Evidence> 저장 크기를 3,755KB에서
        9.3KB로 줄였습니다.
      </>
    ),
  },
  {
    icon: ShieldCheck,
    title: "서버와 어긋나지 않는 화면",
    body: (
      <>
        서버가 보낸 값보다 추측을 앞세우던{" "}
        <Evidence href="/blog/when-to-keep-a-fallback">{"코드 세 곳"}</Evidence>을 서비스를 열기 전에 찾아 고쳤습니다. 버그를
        고치면 그 부분을 되돌려{" "}
        <Evidence href="/blog/passing-tests-that-guarded-nothing">테스트가 실제로 실패하는지</Evidence> 확인합니다.
      </>
    ),
  },
  {
    icon: Accessibility,
    title: "웹 접근성 진단과 개선",
    body: (
      <>
        1년 6개월 동안 금융·공공·대기업 웹 서비스를 WCAG 기준으로 진단하고, 고칠 마크업과 상호작용을 직접
        구현했습니다. 한 대기업 웹 서비스의{" "}
        <Evidence href="/portfolio/snclab">접근성 준수율</Evidence>을 81%에서 96%로 올리는 데 기여했습니다.
      </>
    ),
  },
  {
    icon: Bot,
    title: "AI 코딩 도구를 팀의 작업 절차로",
    body: (
      <>
        매번 다시 설명하던 규칙을 AI 도구가 작업 전에 읽는 스킬로 묶어,{" "}
        <Evidence href="/blog/bumpist-code-build-story">{"프론트엔드 표준을 npx 한 줄로"}</Evidence> 설치하게 했습니다.
        슬래시 커맨드를 클릭으로 실행하는{" "}
        <Evidence href="/portfolio/claude-skills-panel">VS Code 확장</Evidence>은 누적{" "}
        <span className="whitespace-nowrap tabular-nums">{LIVE_STATS.extensionDownloads.toLocaleString("en-US")}회</span>{" "}
        다운로드됐습니다.
      </>
    ),
  },
];

export function HomeIntro() {
  return (
    <header id="intro" className="space-y-8 pt-2 sm:pt-8">
      <HeroGrid targetId="intro" />

      {/* 첫 문장은 사용자가 직접 고른 문장이다. 두 낱말에 형광펜을 긋는다(globals.css .pen-mark).
          "함께 놓고"는 한 구라서 줄이 그 사이에서 갈리지 않게 묶는다 */}
      <h1 className="text-balance text-3xl font-bold leading-snug tracking-tight sm:text-4xl sm:leading-tight">
        <span className="pen-mark">사용자 경험</span>과{" "}
        <span className="pen-mark [animation-delay:300ms]">서비스의 목표</span>를{" "}
        <span className="whitespace-nowrap">함께 놓고</span> 판단하는 프론트엔드 개발자입니다.
      </h1>

      <section aria-labelledby="strengths" className="space-y-5">
        <h2 id="strengths" className="text-base font-semibold text-muted-foreground">
          핵심 역량
        </h2>
        <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {STRENGTHS.map(({ icon: Icon, title, body }) => (
            <li key={title} className="space-y-2">
              <h3 className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
                <Icon aria-hidden="true" className="size-5 shrink-0 text-[hsl(173_58%_28%)] dark:text-primary" />
                {title}
              </h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <p className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">{PROFILE.name}</span>
        <a href={PROFILE.links.email} className={plainLink}>{PROFILE.email}</a>
        <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className={cn(plainLink)}>
          GitHub<span className="sr-only"> (새 창)</span>
        </a>
        <ResumeLink className={plainLink} />
      </p>
    </header>
  );
}
