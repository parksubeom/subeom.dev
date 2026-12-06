import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import {
  getPortfolioChildren,
  getPortfolioEntry,
  getPortfolioIds,
} from "@/entities/project/api/get-portfolio";
import type { PortfolioKind } from "@/entities/project/model/portfolio";
import { getAllPostsFromMd } from "@/entities/post/api/post-fs-fallback";
import { SITE_URL } from "@/shared/config/site";
import { cn } from "@/shared/lib/utils";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPortfolioIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const entry = getPortfolioEntry(id);
  if (!entry) return { title: "Not Found" };
  const url = `${SITE_URL}/portfolio/${entry.id}`;
  return {
    title: `${entry.title} · Portfolio`,
    description: entry.description ?? undefined,
    alternates: { canonical: url },
    openGraph: {
      title: entry.title,
      description: entry.description ?? undefined,
      url,
      type: "article",
    },
  };
}

const KIND_LABEL: Record<PortfolioKind, string> = {
  work: "회사",
  personal: "개인 프로젝트",
  archive: "그 밖의 작업",
};

const linkFocus =
  "rounded-sm outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function formatDate(iso: string | null | undefined) {
  if (!iso) return "";
  const d = new Date(iso);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

function Markdown({ children }: { children: string }) {
  return (
    <div className="prose prose-neutral max-w-none leading-relaxed dark:prose-invert prose-a:text-[hsl(173_58%_28%)] dark:prose-a:text-primary prose-a:underline-offset-4 prose-strong:text-foreground">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
    </div>
  );
}

export default async function PortfolioDetailPage({ params }: Props) {
  const { id } = await params;
  const entry = getPortfolioEntry(id);
  if (!entry) notFound();

  const parent = entry.parent ? getPortfolioEntry(entry.parent) : null;
  const children = getPortfolioChildren(entry.id);
  const posts = getAllPostsFromMd();
  const evidence = entry.evidence
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const detail = entry.detail;
  const meta: { term: string; value: string }[] = [
    { term: "구분", value: [KIND_LABEL[entry.kind], entry.org].filter(Boolean).join(" · ") },
    ...(entry.period ? [{ term: "기간", value: entry.period }] : []),
    ...(detail?.role ? [{ term: "역할", value: detail.role }] : []),
    ...(detail?.team ? [{ term: "인원", value: detail.team }] : []),
  ];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: `${SITE_URL}/portfolio` },
      { "@type": "ListItem", position: 3, name: entry.title, item: `${SITE_URL}/portfolio/${entry.id}` },
    ],
  };

  return (
    <article className="break-keep space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <header className="space-y-6">
        <Link
          href={parent ? `/portfolio/${parent.id}` : "/portfolio"}
          className={cn("inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground", linkFocus)}
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {parent ? parent.title : "Portfolio"}
        </Link>

        <div className="space-y-3">
          <h1 className="text-balance text-4xl font-bold tracking-tight">{entry.title}</h1>
          {entry.award && <p className="font-medium text-[hsl(173_58%_28%)] dark:text-primary">{entry.award}</p>}
          {entry.description && (
            <p className="text-lg leading-relaxed text-muted-foreground">{entry.description}</p>
          )}
        </div>

        <dl className="grid grid-cols-[4.5rem_1fr] gap-x-4 gap-y-2 border-y border-border py-4 text-sm sm:gap-x-6">
          {meta.map(({ term, value }) => (
            <div key={term} className="contents">
              <dt className="font-medium text-muted-foreground">{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
          {entry.metric && (
            <div className="contents">
              <dt className="font-medium text-muted-foreground">대표 수치</dt>
              <dd>
                <span className="font-bold tabular-nums">{entry.metric.value}</span>{" "}
                <span className="text-muted-foreground">{entry.metric.label}</span>
              </dd>
            </div>
          )}
        </dl>

        {entry.techStack.length > 0 && (
          <ul aria-label="사용 기술" className="flex flex-wrap gap-2">
            {entry.techStack.map((tech) => (
              <li key={tech}>
                <span className="inline-block rounded-full border border-border px-2.5 py-0.5 text-xs text-foreground/80">{tech}</span>
              </li>
            ))}
          </ul>
        )}
      </header>

      {detail?.overview && <Markdown>{detail.overview}</Markdown>}

      {detail?.sections?.map((section) => (
        <section key={section.title} className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">{section.title}</h2>
          <Markdown>{section.content}</Markdown>
        </section>
      ))}

      {children.length > 0 && (
        <section aria-labelledby="children-title" className="space-y-4">
          <h2 id="children-title" className="text-2xl font-bold tracking-tight">도구별로 보기</h2>
          <ul className="divide-y divide-border border-y border-border">
            {children.map((child) => (
              <li key={child.id}>
                <Link href={`/portfolio/${child.id}`} className={cn("group flex items-start justify-between gap-4 py-4", linkFocus)}>
                  <span className="space-y-1">
                    <span className="block font-bold transition-colors group-hover:text-[hsl(173_58%_28%)] dark:group-hover:text-primary">{child.title}</span>
                    {child.description && (
                      <span className="block text-sm leading-relaxed text-muted-foreground">{child.description}</span>
                    )}
                  </span>
                  <ArrowRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary motion-reduce:transition-none" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {evidence.length > 0 && (
        <section aria-labelledby="evidence-title" className="space-y-4">
          <h2 id="evidence-title" className="text-2xl font-bold tracking-tight">이 작업을 적은 글</h2>
          <ul className="divide-y divide-border border-y border-border">
            {evidence.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className={cn("group flex items-baseline justify-between gap-4 py-3", linkFocus)}>
                  <span className="font-medium transition-colors group-hover:text-[hsl(173_58%_28%)] dark:group-hover:text-primary">{post.title}</span>
                  <time dateTime={post.published_at ?? undefined} className="shrink-0 text-sm tabular-nums text-muted-foreground">
                    {formatDate(post.published_at)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(entry.demoUrl || entry.githubUrl) && (
        <p className="flex flex-wrap gap-x-6 gap-y-2">
          {entry.demoUrl && (
            <a href={entry.demoUrl} target="_blank" rel="noopener noreferrer" className={cn("inline-flex items-center gap-1.5 font-medium text-[hsl(173_58%_28%)] dark:text-primary underline-offset-4 hover:underline", linkFocus)}>
              바로 가기 <ExternalLink aria-hidden="true" className="size-4" />
              <span className="sr-only">(새 창)</span>
            </a>
          )}
          {entry.githubUrl && (
            <a href={entry.githubUrl} target="_blank" rel="noopener noreferrer" className={cn("inline-flex items-center gap-1.5 font-medium text-[hsl(173_58%_28%)] dark:text-primary underline-offset-4 hover:underline", linkFocus)}>
              GitHub <ExternalLink aria-hidden="true" className="size-4" />
              <span className="sr-only">(새 창)</span>
            </a>
          )}
        </p>
      )}
    </article>
  );
}
