import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { SITE_URL } from "@/shared/config/site";
import { BlogList, blogPageNumbers, parsePage } from "../../_list/blog-list";

// /blog/page/2 처럼 쪽 번호가 경로에 있는 목록. 배포할 때 모든 쪽을 미리 만들고, 새 글로 쪽이 늘면 그 자리에서 만든다.
export const revalidate = 60;

type Props = { params: Promise<{ page: string }> };

export async function generateStaticParams() {
  return (await blogPageNumbers()).map((page) => ({ page }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Blog ${page}쪽`,
    description: "박수범이 일하면서 재 보고 고친 것과 만들면서 배운 것을 적는 블로그입니다.",
    alternates: { canonical: `${SITE_URL}/blog/page/${page}` },
  };
}

export default async function BlogPagedPage({ params }: Props) {
  const page = parsePage((await params).page);
  if (page === null) notFound();
  if (page === 1) permanentRedirect("/blog");
  return <BlogList page={page} />;
}
