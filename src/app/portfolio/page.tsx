import { PortfolioTimeline } from "@/widgets/portfolio/ui/portfolio-timeline";
import { getPortfolioTimeline } from "@/entities/project/api/get-portfolio";
import { SITE_URL } from "@/shared/config/site";

export const metadata = {
  title: "Portfolio",
  description:
    "회사에서 한 일과 개인·팀 프로젝트를 최근 해부터 연도별로 정리했습니다. 항목을 누르면 자세한 내용이 나오고, 과정을 적은 글이 있으면 함께 이어집니다.",
  alternates: {
    canonical: `${SITE_URL}/portfolio`,
  },
};

export default function PortfolioPage() {
  const years = getPortfolioTimeline();

  return (
    <div className="break-keep space-y-12">
      <header className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Portfolio</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {/* 순서의 근거: get-portfolio.ts rankInYear (같은 해 안에서는 수상 → 회사 → 개인 → 그 밖의 작업, 다음이 시작일).
              근거 글이 없는 항목(snclab, ssem 등 evidence: [])이 있어 "글로 이어집니다"라고 단정하지 않는다.
              팀 프로젝트(uncover, FE 3·BE 2)도 있어 "혼자 만든 것"이라 하지 않는다. */}
          회사에서 한 일과 개인·팀 프로젝트를 최근 해부터 연도별로 정리했습니다. 같은 해 안에서는 수상작, 회사 일, 개인 작업, 그 밖의
          작업 순입니다. 항목을 누르면 자세한 내용이 나오고, 과정을 적은 글이 있으면 함께 이어집니다.
        </p>
      </header>

      <PortfolioTimeline years={years} />
    </div>
  );
}
