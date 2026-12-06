import { notFound } from "next/navigation";
import { PostListSection } from "@/widgets/blog";
import { getBlogListPosts } from "@/entities/post/api/get-posts";

/*
 * 블로그 목록 경로(/blog, /blog/page/[page], /blog/tag/[tag], /blog/tag/[tag]/page/[page])가 함께 쓰는 부분.
 * 글 목록은 getBlogListPosts 로 한 번 받고(본문 제외, 60초 캐시), 쪽 나누기와 태그 거르기는 여기서 계산한다.
 */

export const BLOG_PAGE_SIZE = 5;

async function load(tag?: string) {
  const all = await getBlogListPosts();
  const filtered = tag ? all.filter((p) => (p.tags ?? []).includes(tag)) : all;
  const totalPages = Math.max(1, Math.ceil(filtered.length / BLOG_PAGE_SIZE));
  const allTags = Array.from(new Set(all.flatMap((p) => p.tags ?? []))).sort();
  return { filtered, totalPages, allTags };
}

export async function BlogList({ page, tag }: { page: number; tag?: string }) {
  const { filtered, totalPages, allTags } = await load(tag);
  // 글이 없는 태그, 범위를 벗어난 쪽은 없는 페이지로 둔다
  if ((tag && filtered.length === 0) || page < 1 || page > totalPages) notFound();
  const posts = filtered.slice((page - 1) * BLOG_PAGE_SIZE, page * BLOG_PAGE_SIZE);
  return (
    <PostListSection
      initialPosts={posts}
      currentPage={page}
      totalPages={totalPages}
      selectedTag={tag}
      allTags={allTags}
      allPosts={filtered} // 검색할 때 쓰는 전체 목록(선택한 태그 안에서)
    />
  );
}

/** 미리 만들 쪽 번호. 1쪽은 /blog(또는 /blog/tag/[tag]) 이라 2쪽부터 */
export async function blogPageNumbers(tag?: string): Promise<string[]> {
  const { totalPages } = await load(tag);
  return Array.from({ length: totalPages - 1 }, (_, i) => String(i + 2));
}

export async function blogTags(): Promise<string[]> {
  return (await load()).allTags;
}

/** 주소의 쪽 번호. "2" 같은 양의 정수만 받는다 */
export function parsePage(raw: string): number | null {
  return /^[1-9]\d*$/.test(raw) ? Number(raw) : null;
}

/** 주소의 태그. 한글 태그는 퍼센트 인코딩된 채로 들어올 때가 있어 한 번 푼다 */
export function parseTag(raw: string): string {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}
