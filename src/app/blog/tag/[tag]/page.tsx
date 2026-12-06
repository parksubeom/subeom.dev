import type { Metadata } from "next";
import { SITE_URL } from "@/shared/config/site";
import { BlogList, blogTags, parseTag } from "../../_list/blog-list";

// /blog/tag/Vue 처럼 태그가 경로에 있는 목록. 배포할 때 모든 태그를 미리 만들고, 새 태그는 그 자리에서 만든다.
export const revalidate = 60;

type Props = { params: Promise<{ tag: string }> };

export async function generateStaticParams() {
  return (await blogTags()).map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tag = parseTag((await params).tag);
  return {
    title: `${tag} 태그`,
    description: `박수범의 블로그에서 ${tag} 태그가 붙은 글입니다.`,
    alternates: { canonical: `${SITE_URL}/blog/tag/${encodeURIComponent(tag)}` },
  };
}

export default async function BlogTagPage({ params }: Props) {
  const tag = parseTag((await params).tag);
  return <BlogList page={1} tag={tag} />;
}
