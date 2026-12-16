import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPostsFromMd } from "@/entities/post/api/post-fs-fallback";
import { PROFILE } from "@/shared/config/profile";
import { cn } from "@/shared/lib/utils";
import { KeepUnits } from "@/shared/ui/keep-units";
import { ResumeLink } from "@/shared/ui/resume-link";
import { TitleWithArrow } from "@/shared/ui/title-with-arrow";

/*
 * 소개 페이지. 한 장짜리 이력서처럼 읽히게 둔다.
 *
 * 원칙: 여기 적는 주장은 근거가 있어야 한다.
 * - "일하는 방식"의 각 줄은 그 일을 실제로 한 기록(블로그 글)으로 링크한다.
 * - 경력의 수치는 이력서 원본(bumpist-resume/resume.data.js)과 같은 값만 쓰고,
 *   자세한 과정은 포트폴리오 상세로 넘긴다.
 * - 근거를 댈 수 없는 문장(검색 순위, 누적 버그 해소 같은 것)은 싣지 않는다.
 */

const PRACTICES: { text: string; evidence: string }[] = [
  { text: "느리다는 보고는 구간별로 재서 원인을 먼저 찾습니다.", evidence: "canvas-save-10s-to-0.5s" },
  { text: "서버가 보낸 값을 화면이 추측으로 덮어쓰지 않게 합니다.", evidence: "when-to-keep-a-fallback" },
  { text: "고친 코드를 되돌려 테스트가 실제로 실패하는지 확인합니다.", evidence: "passing-tests-that-guarded-nothing" },
  { text: "AI가 낸 결과도 다시 재서 우선순위를 정합니다.", evidence: "ai-found-22-bugs-worst-was-not-listed" },
  { text: "지표는 보는 사람이 판단할 수 있는 단위로 정합니다.", evidence: "metric-definition-matters-more-than-feature" },
  // 근거: 글 15행 "AI에게도 매번 같은 맥락을 처음부터 다시 설명했다", 19행 "Claude가 작업 전에 자동으로 읽고 실행하는 스킬로".
  // 습관으로 적을 수 있는 이유: 사례가 둘 이상이다. bumpist-code(이 글)와, 망 분리 저장소 코드 이관 절차를
  // AI 코딩 도구 스킬로 만든 일(projects/mathcanvas.md "사내 도구" 단락, 이력서 sync 항목).
  { text: "매번 다시 설명하던 규칙은 AI 도구가 작업 전에 읽는 스킬로 만들어 둡니다.", evidence: "bumpist-code-build-story" },
];

/*
 * 줄마다 근거 위치(포트폴리오 상세 기록과 글). 원인과 결과, 누가 한 일인지, 측정 조건을 기록과 같은 범위로만 적는다.
 * detailLabel: 근거 글이 붙은 상세(mathcanvas)만 "과정과 근거 보기", 근거 글이 없는 상세는 "자세히 보기".
 */
const EXPERIENCE = [
  {
    company: "(주)코드넛",
    role: "프론트엔드 개발",
    period: "2026.03 ~ 재직 중",
    detail: "/portfolio/mathcanvas",
    detailLabel: "과정과 근거 보기",
    lines: [
      // when-to-keep-a-fallback 46·118·120·146행. 증상은 기획에서 티켓으로 왔으므로(three-paths 13행) '발견'이라 쓰지 않는다.
      "활동 여부·슬라이드 종류·열람 여부를 추측하던 코드 3종을 오픈 전에 걷어냄 (활동 여부는 학생 7명 전원을 '활동 있음'으로 잘못 표시하고 있었음)",
      // mathcanvas.md 결과 단락, canvas-save 21~25·71행, slide-thumbnail 41·168행
      "구간별로 재서 병목(화면 캡처)을 찾고 캡처 방식을 바꿔, 캔버스 저장 10.1초 → 0.56초 (3D 교구 9개 기준), 슬라이드 전환 멈춤 2.8초 → 0.3초",
      // 이력서 68행 "고친 것은 테스트로 고정", mathcanvas.md "새로 쓴 테스트 130건", 약 7,900건은 프로젝트 전체 수(2026-12-08 기준, mathcanvas.md 결과 단락)
      "고친 것은 회귀 테스트로 고정 (새로 쓴 테스트 130건, 프로젝트 전체 Vitest 테스트 약 7,900건)",
    ],
  },
  {
    company: "(주)에스앤씨랩",
    role: "연구원 · 웹 접근성 진단과 개선 구현",
    period: "2024.09 ~ 2026.02",
    detail: "/portfolio/snclab",
    detailLabel: "자세히 보기",
    lines: [
      // snclab.md CJ 그룹 단락
      "CJ 그룹 웹 접근성 준수율 81% → 96% 달성에 기여 (인증 기준 95% 이상)",
      // snclab.md 저축은행중앙회·신협 단락 1·2번째 줄
      "저축은행중앙회·신협 접근성 감리와 WA 인증 심사 대응에서 1차 통과율 95%, 개발사와의 소통 가이드라인 배포로 평균 재진단 2.5회 → 0~1회",
      // snclab.md 같은 단락 3번째 줄
      "WCAG 명세를 사내 지식베이스로 정리하고 비개발 직군을 교육해 질의 메일 40% 감소",
    ],
  },
  {
    company: "널리소프트",
    role: "문제해결팀 사원",
    period: "2024.03 ~ 2024.07",
    detail: "/portfolio/ssem",
    detailLabel: "자세히 보기",
    lines: [
      // ssem.md team "개발 3명 (홈페이지 리뉴얼)", 홈페이지 리뉴얼 단락
      "개발자 3명이 함께한 홈페이지 반응형 리뉴얼 뒤 PC 프로그램 다운로드 13%, 앱 다운로드 8% 증가",
      // ssem.md 운영 반영 백오피스 단락
      "운영 반영 절차를 SVN 커밋 목록을 불러와 요청서를 쓰는 화면으로 바꿔, 3일 걸리던 배포 준비가 즉시 반영되게 함",
      // ssem.md React 이관 단락
      "jQuery 레거시 화면을 React로 옮기며 중복 코드를 걷어내, 옮긴 화면의 코드 줄 수 27% 감소",
    ],
  },
];

const AWARDS = [
  {
    // 수상명, 시기, 부가 정보 줄은 사용자가 준 문구 그대로 쓴다(2026-12-06).
    title: "2026 데이터+AI 혁신챌린지 데이터안심구역 경진대회 최우수상",
    note: "한국국토정보공사장상 · 과학기술정보통신부 주최 · 프로젝트: 언덕 위 우리동네",
    period: "2026.12",
    // 어떤 프로젝트인지. 근거는 projects/evenly.md
    lines: [
      // description, detailInfo.team "1인 참가"
      "지도앱이 평지를 기준으로 언덕 동네의 이동 부담을 낮게 잡는 문제를 다룬 데이터 분석, 1인 참가",
      // 문제 정의 단락, metric(건물 약 20만 3,400개, 서울 5개 구), 데이터 단락
      "경사와 계단을 반영한 왕복 시간 지표로 서울 5개 구 건물 약 20만 3,400개의 약국 접근 시간을 건물 단위로 계산",
      // 결과 단락
      "관악구에서 왕복 시간이 10분 넘게 늘어나는 건물 874개를 찾고, 서울시 선정지 밖 은천동 두 곳에 몰려 있음을 제시",
    ],
    detail: "/portfolio/evenly",
  },
];

const EDUCATION = [
  { school: "항해 플러스", degree: "프론트엔드 7기 심화", period: "2025.10 ~ 2026.01", note: "Best Practice 5회 선정, 팀장 수료" },
  { school: "코드스테이츠", degree: "프론트엔드 43기", period: "2022.12 ~ 2023.06", note: "기수 1위 수료" },
  { school: "전남대학교", degree: "멀티미디어", period: "2015.03 ~ 2024.08", note: "졸업" },
];

const focusRing =
  "rounded-sm outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const accentLink = "font-medium text-[hsl(173_58%_28%)] dark:text-primary underline-offset-4 hover:underline";

/* 한 장 이력서의 행: 왼쪽 날짜 칸(포트폴리오 연도 칸과 같은 6.5rem), 오른쪽 내용 */
function Row({ period, children }: { period: string; children: React.ReactNode }) {
  // 넓은 화면에서는 "시작 ~" 과 "끝"을 두 줄로 고정한다. 6.5rem 칸에서 "재직 중"이 쪼개지지 않게.
  const [start, end] = period.split(" ~ ");
  return (
    <div className="grid gap-1 py-5 sm:grid-cols-[6.5rem_1fr] sm:gap-0">
      <p className="pt-0.5 text-sm tabular-nums text-muted-foreground">
        {end ? (
          <>
            <span className="sm:block">{start} ~</span> <span className="whitespace-nowrap sm:block">{end}</span>
          </>
        ) : (
          period
        )}
      </p>
      <div>{children}</div>
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-border pt-8">
      <h2 id={id} className="text-2xl font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function DetailLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className={cn("group mt-3 inline-flex items-center gap-1 text-sm", accentLink, focusRing)}>
      {label}
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5 motion-reduce:transition-none"
      />
    </Link>
  );
}

export function AboutPage() {
  const posts = getAllPostsFromMd();
  const practices = PRACTICES.map((p) => ({
    ...p,
    post: posts.find((post) => post.slug === p.evidence) ?? null,
  })).filter((p) => p.post);

  return (
    <div className="break-keep space-y-12 pb-12">
      <header className="space-y-5">
        <h1 className="text-4xl font-bold tracking-tight">About</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
          프론트엔드 개발자 박수범입니다. 웹 접근성 진단과 개선을 1년 6개월 했고, 지금은 교사와 학생이 함께 쓰는 수업 도구의
          화면을 만들고 있습니다. 그 일을 하며 측정한 과정과 틀렸던 가설은{" "}
          <Link href="/blog" className={cn(accentLink, focusRing)}>블로그</Link>에 적어 둡니다.
        </p>
        <p className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-sm text-muted-foreground">
          <a href={PROFILE.links.email} className={cn(accentLink, focusRing)}>{PROFILE.email}</a>
          <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className={cn(accentLink, focusRing)}>
            GitHub<span className="sr-only"> (새 창)</span>
          </a>
          <ResumeLink className={cn(accentLink, focusRing)} />
        </p>
      </header>

      <Section id="practices" title="일하는 방식">
        <p className="mt-2 text-sm text-muted-foreground">줄마다 그 일을 실제로 한 기록을 붙였습니다.</p>
        {/* 아래 테두리는 두지 않는다. 다음 섹션의 위 괘선과 겹쳐 두 줄이 되기 때문이다. */}
        <ul className="mt-4 divide-y divide-border border-t border-border">
          {practices.map(({ text, post }) => (
            <li key={text} className="space-y-1.5 py-4">
              <p className="text-pretty font-medium">{text}</p>
              <Link
                href={`/blog/${post!.slug}`}
                className={cn(
                  "group inline text-sm leading-snug text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:text-foreground motion-reduce:transition-none",
                  focusRing,
                )}
              >
                <span className="underline decoration-border underline-offset-4 transition-colors duration-150 group-hover:decoration-primary group-focus-visible:decoration-primary motion-reduce:transition-none">
                  <TitleWithArrow title={post!.title} arrowClassName="ml-1 size-3.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" title="경력">
        <div className="mt-2 divide-y divide-border">
          {EXPERIENCE.map((job) => (
            <Row key={job.company} period={job.period}>
              <h3 className="text-lg font-bold">
                {job.company}
                <span className="ml-2 text-base font-normal text-muted-foreground">{job.role}</span>
              </h3>
              <ul className="mt-2 space-y-1.5 text-base leading-relaxed">
                {job.lines.map((line) => (
                  <li key={line} className="relative text-pretty pl-4 before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-muted-foreground/60">
                    <KeepUnits text={line} />
                  </li>
                ))}
              </ul>
              <DetailLink href={job.detail} label={job.detailLabel} />
            </Row>
          ))}
        </div>
      </Section>

      <Section id="awards" title="수상">
        {AWARDS.map((a) => (
          <Row key={a.title} period={a.period}>
            <h3 className="text-balance text-lg font-bold">{a.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{a.note}</p>
            {/* 경력 행과 같은 모양의 핵심 줄 */}
            <ul className="mt-2 space-y-1.5 text-base leading-relaxed">
              {a.lines.map((line) => (
                <li key={line} className="relative text-pretty pl-4 before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-muted-foreground/60">
                  <KeepUnits text={line} />
                </li>
              ))}
            </ul>
            {/* "수상한 분석"은 '의심스러운 분석'으로도 읽혀 쓰지 않는다 */}
            <DetailLink href={a.detail} label="수상작 보기" />
          </Row>
        ))}
      </Section>

      <Section id="education" title="교육">
        <div className="mt-2 divide-y divide-border">
          {EDUCATION.map((e) => (
            <Row key={e.school} period={e.period}>
              <h3 className="text-lg font-bold">
                {e.school}
                <span className="ml-2 text-base font-normal text-muted-foreground">{e.degree}</span>
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{e.note}</p>
            </Row>
          ))}
        </div>
      </Section>
    </div>
  );
}
