import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { SITE_URL } from "@/shared/config/site";
import { blogListHref } from "@/entities/post/lib/blog-href";
import { BlogList, blogPageNumbers, blogTags, parsePage, parseTag } from "../../../../_list/blog-list";

// /blog/tag/Vue/page/2 처럼 태그 안에서 쪽을 나눈 목록. 글이 5편을 넘는 태그만 생긴다.
export const revalidate = 60;

type Props = { params: Promise<{ tag: string; page: string }> };

export async function generateStaticParams() {
  const params: { tag: string; page: string }[] = [];
  for (const tag of await blogTags()) {
    for (const page of await blogPageNumbers(tag)) params.push({ tag, page });
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const tag = parseTag(p.tag);
  return {
    title: `${tag} 태그 ${p.page}쪽`,
    description: `박수범의 블로그에서 ${tag} 태그가 붙은 글입니다.`,
    alternates: { canonical: `${SITE_URL}/blog/tag/${encodeURIComponent(tag)}/page/${p.page}` },
  };
}

export default async function BlogTagPagedPage({ params }: Props) {
  const p = await params;
  const tag = parseTag(p.tag);
  const page = parsePage(p.page);
  if (page === null) notFound();
  if (page === 1) permanentRedirect(blogListHref({ tag }));
  return <BlogList page={page} tag={tag} />;
}
