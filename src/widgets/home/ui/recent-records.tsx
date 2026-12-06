import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { KindLegend, TimelineAxisList } from "@/widgets/portfolio/ui/portfolio-timeline";
import type { PortfolioEntry, PortfolioKind } from "@/entities/project/model/portfolio";
import type { Post } from "@/entities/post/model/types";
import { postTitle } from "@/entities/post/lib/post-title";
import { cn } from "@/shared/lib/utils";

const moreLink =
  "group inline-flex items-center gap-1 text-sm font-medium text-[hsl(173_58%_28%)] dark:text-primary " +
  "rounded-sm outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function SectionHead({ id, title, href, more }: { id: string; title: string; href: string; more: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 id={id} className="text-2xl font-bold tracking-tight">{title}</h2>
      <Link href={href} className={moreLink}>
        {more}
        <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" />
      </Link>
    </div>
  );
}

/* 첫 화면 문장의 근거가 되는 대표 작업. 포트폴리오 타임라인과 같은 축과 점을 쓴다.
   메인에는 회사 이름을 쓰지 않는다(사용자 지시).
   제목을 "최근 작업"이라 하지 않는 이유: 순서가 시작일 순이 아니라 포트폴리오와 같은 같은 해 안의 순서
   (수상 → 회사 → 개인, get-portfolio.ts rankInYear)라서, "최근"이라 쓰면 위에서 아래가 최신순으로 읽힌다.
   "대표 작업"은 메인 구성을 정할 때 사용자가 쓴 이름이다. */
export function RecentWork({ entries }: { entries: PortfolioEntry[] }) {
  if (entries.length === 0) return null;
  // 점 색의 뜻은 보이는 항목에 있는 갈래만 적는다
  const kinds = (["work", "personal", "archive"] as PortfolioKind[]).filter((k) =>
    entries.some((e) => e.kind === k),
  );
  return (
    <section aria-labelledby="recent-work" className="space-y-6">
      <div className="space-y-2">
        <SectionHead id="recent-work" title="대표 작업" href="/portfolio" more="전체 포트폴리오" />
        {kinds.length > 1 && <KindLegend kinds={kinds} />}
      </div>
      <TimelineAxisList entries={entries} showOrg={false} />
    </section>
  );
}

function formatDate(iso: string | null | undefined) {
  if (!iso) return "";
  const d = new Date(iso);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

export function RecentPosts({ posts }: { posts: Post[] }) {
  return (
    <section aria-labelledby="recent-posts" className="space-y-4">
      <SectionHead id="recent-posts" title="최근 글" href="/blog" more="모든 글" />
      {posts.length === 0 ? (
        <p className="py-6 text-muted-foreground">아직 올린 글이 없습니다.</p>
      ) : (
        <ul className="divide-y divide-border border-y border-border">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className={cn(
                  "group grid gap-1 py-4 sm:grid-cols-[6.5rem_1fr] sm:gap-0",
                  "rounded-sm outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                )}
              >
                <time dateTime={post.published_at ?? undefined} className="pt-0.5 text-sm tabular-nums text-muted-foreground">
                  {formatDate(post.published_at)}
                </time>
                <span className="font-semibold leading-snug transition-colors duration-150 group-hover:text-[hsl(173_58%_28%)] dark:group-hover:text-primary motion-reduce:transition-none">
                  {postTitle(post)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
