import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { KindLegend, TimelineAxisList } from "@/widgets/portfolio/ui/portfolio-timeline";
import type { PortfolioEntry, PortfolioKind } from "@/entities/project/model/portfolio";
import type { Post } from "@/entities/post/model/types";
import { postTitle } from "@/entities/post/lib/post-title";
import type { RecentActivity as Activity } from "@/shared/config/recent-activities";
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

/* 수상·발표처럼 사진이 있는 최근 일. 소개 페이지의 날짜 칸 행(Record Row)과 같은 6.5rem 날짜 칸을 쓰고,
   내용 칸에 4:5 사진과 글을 나란히 둔다. 640px 미만에서는 날짜가 위로 올라간다.
   더보기 링크를 두지 않는다(모아 둔 목록 페이지가 없다). */
export function RecentActivities({ activities }: { activities: Activity[] }) {
  if (activities.length === 0) return null;
  return (
    <section aria-labelledby="recent-activity" className="space-y-4">
      <h2 id="recent-activity" className="text-2xl font-bold tracking-tight">최근 활동</h2>
      <ul className="divide-y divide-border border-y border-border">
        {activities.map((a, i) => (
          <li key={a.href + a.date} className="grid gap-3 py-5 sm:grid-cols-[6.5rem_1fr] sm:gap-0">
            <time dateTime={a.date} className="pt-0.5 text-sm tabular-nums text-muted-foreground">
              {formatDate(a.date)}
            </time>
            <div className="flex items-start gap-4 sm:gap-5">
              <Image
                src={a.image.src}
                alt={a.image.alt}
                width={a.image.width}
                height={a.image.height}
                sizes="(min-width: 640px) 9rem, 7rem"
                priority={i === 0}
                className="h-auto w-28 shrink-0 rounded-lg border border-border sm:w-36"
              />
              <div className="min-w-0 space-y-2">
                <h3 className="text-lg font-bold leading-snug tracking-tight">{a.title}</h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">{a.body}</p>
                <Link href={a.href} className={moreLink}>
                  {a.linkLabel}
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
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
