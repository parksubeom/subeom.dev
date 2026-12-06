import Link from "next/link";
import type { PortfolioYear } from "@/entities/project/api/get-portfolio";
import type {
  PortfolioEntry,
  PortfolioKind,
} from "@/entities/project/model/portfolio";
import { cn } from "@/shared/lib/utils";
import { KeepUnits } from "@/shared/ui/keep-units";
import { TitleWithArrow } from "@/shared/ui/title-with-arrow";

/* 축 위의 점. 평소에는 갈래를 구분한다: 회사 일은 본문색, 개인 작업은 primary, 그 밖의 작업은 속이 빈 점. */
const DOT: Record<PortfolioKind, string> = {
  work: "bg-foreground border-foreground",
  personal: "bg-primary border-primary",
  archive: "bg-background border-muted-foreground",
};

/* hover·focus 에서는 갈래와 상관없이 점이 primary 로 채워지고, 배경색 간격을 둔 고리가 둘러진다.
   이 화면의 유일한 상태 전환이고, 축이 상태를 싣는다. */
const DOT_ACTIVE =
  "group-hover:bg-primary group-hover:border-primary group-focus-visible:bg-primary group-focus-visible:border-primary " +
  "group-hover:shadow-[0_0_0_3px_hsl(var(--background)),0_0_0_5px_hsl(var(--primary))] " +
  "group-focus-visible:shadow-[0_0_0_3px_hsl(var(--background)),0_0_0_5px_hsl(var(--primary))]";

const KIND_LABEL: Record<PortfolioKind, string> = {
  work: "회사",
  personal: "개인",
  archive: "그 밖의 작업",
};

/* 축 선의 x 좌표. 항목 칸의 왼쪽 끝에서 선 두께(2px)만큼 왼쪽으로 둬야 점의 가운데와 맞는다. */
const AXIS_X = "left-[-2px] sm:left-[calc(6.5rem-2px)]";

/* outline 은 배경을 칠하지 않아 점 무늬 배경 위에서도 이음매가 생기지 않는다 */
const linkFocus =
  "rounded-md outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

function Dot({ kind, small = false }: { kind: PortfolioKind; small?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute rounded-full border-2 transition-[background-color,border-color,box-shadow] duration-150 motion-reduce:transition-none",
        small ? "-left-[5px] top-[0.55rem] size-2" : "-left-[7px] top-[0.7rem] size-3",
        DOT[kind],
        DOT_ACTIVE,
      )}
    />
  );
}

/* 점 색이 무엇을 뜻하는지 알려 주는 한 줄. 점을 보여 주는 화면에는 이 줄도 함께 둔다. */
export function KindLegend({ kinds }: { kinds: PortfolioKind[] }) {
  return (
    <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
      {kinds.map((kind) => (
        <span key={kind} className="inline-flex items-center gap-2">
          <span aria-hidden="true" className={cn("size-2.5 rounded-full border-2", DOT[kind])} />
          {KIND_LABEL[kind]}
        </span>
      ))}
    </p>
  );
}

function MainItem({ entry, showOrg = true }: { entry: PortfolioEntry; showOrg?: boolean }) {
  const meta = [showOrg ? entry.org : null, entry.period].filter(Boolean).join(" · ");
  return (
    <li className="relative pl-7">
      <Link href={`/portfolio/${entry.id}`} className={cn("group block py-2", linkFocus)}>
        <Dot kind={entry.kind} />
        <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-xl font-bold tracking-tight">
            <TitleWithArrow title={entry.title} />
          </span>
          {entry.award && (
            <span className="text-sm font-medium text-[hsl(173_58%_28%)] dark:text-primary">
              {entry.award}
            </span>
          )}
        </span>
        <span className="mt-1 block text-sm text-muted-foreground">
          <span className="sr-only">{KIND_LABEL[entry.kind]} · </span>
          {meta}
        </span>
        {/* 제목만으로는 무엇을 만든 일인지 알 수 없어서 한 줄로 적는다 */}
        {entry.summary && (
          <span className="mt-1.5 block text-pretty text-base leading-relaxed text-foreground/85">{entry.summary}</span>
        )}
        {entry.metric && (
          <span className="mt-1.5 block text-base leading-relaxed">
            <span className="font-bold tabular-nums">{entry.metric.value}</span>
            <span className="text-muted-foreground"> <KeepUnits text={entry.metric.label} /></span>
          </span>
        )}
      </Link>
    </li>
  );
}

function ArchiveItem({ entry }: { entry: PortfolioEntry }) {
  return (
    <li className="relative pl-7">
      <Link
        href={`/portfolio/${entry.id}`}
        className={cn("group flex flex-wrap items-baseline gap-x-2 py-1 text-sm", linkFocus)}
      >
        <Dot kind="archive" small />
        <span className="font-medium">{entry.title}</span>
        <span className="text-sm text-muted-foreground">
          <span className="sr-only">그 밖의 작업 · </span>
          {entry.period}
        </span>
      </Link>
    </li>
  );
}

/** 연도 없이 축 하나에 항목만 잇는 목록. 메인의 "대표 작업"처럼 타임라인 일부를 보여 줄 때 쓴다. */
export function TimelineAxisList({
  entries,
  showOrg = true,
}: {
  entries: PortfolioEntry[];
  showOrg?: boolean;
}) {
  return (
    <div className="relative">
      <span aria-hidden="true" className="absolute bottom-2 top-3 left-[-2px] w-0.5 bg-border" />
      <ul className="space-y-5">
        {entries.map((e) => <MainItem key={e.id} entry={e} showOrg={showOrg} />)}
      </ul>
    </div>
  );
}

export function PortfolioTimeline({ years }: { years: PortfolioYear[] }) {
  if (years.length === 0) {
    return (
      <p className="py-16 text-center text-muted-foreground">
        아직 올린 작업이 없습니다.
      </p>
    );
  }

  return (
    <div className="space-y-10">
      <KindLegend kinds={["work", "personal", "archive"]} />

      {/* 축은 연도마다 끊지 않고 전체를 한 줄로 관통한다 */}
      <div className="relative space-y-10">
        <span aria-hidden="true" className={cn("absolute bottom-2 top-3 w-0.5 bg-border", AXIS_X)} />

        {years.map(({ year, entries }) => {
          const main = entries.filter((e) => e.kind !== "archive");
          const archive = entries.filter((e) => e.kind === "archive");
          return (
            <section
              key={year}
              aria-labelledby={`year-${year}`}
              className="relative grid gap-3 sm:grid-cols-[6.5rem_1fr] sm:gap-0"
            >
              <h2
                id={`year-${year}`}
                className="self-start pl-7 text-3xl font-bold tabular-nums tracking-tight text-primary sm:pl-0 sm:pt-1"
              >
                {year}
              </h2>
              <div>
                {main.length > 0 && (
                  <ul className="space-y-5">
                    {main.map((e) => <MainItem key={e.id} entry={e} />)}
                  </ul>
                )}
                {archive.length > 0 && (
                  <ul className={cn("space-y-1", main.length > 0 && "mt-4")}>
                    {archive.map((e) => <ArchiveItem key={e.id} entry={e} />)}
                  </ul>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
