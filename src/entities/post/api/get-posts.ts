import { unstable_cache } from "next/cache";
import { createStaticClient } from "@/shared/lib/supabase/static";
import {
  getAllPostsFromMd,
  getAllTagsFromMd,
  isSupabaseConfigured,
} from "./post-fs-fallback";
import type { Post } from "@/entities/post/model/types";

function filterByTag<T extends { tags: string[] | null }>(
  posts: T[],
  tag?: string,
): T[] {
  if (!tag) return posts;
  return posts.filter((p) => (p.tags ?? []).includes(tag));
}

export async function getPosts(
  page: number = 1,
  limit: number = 5,
  tag?: string,
): Promise<Post[]> {
  if (!isSupabaseConfigured()) {
    const all = filterByTag(getAllPostsFromMd(), tag);
    const from = (page - 1) * limit;
    return all.slice(from, from + limit);
  }

  const supabase = createStaticClient();
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let query = supabase
    .from("posts")
    .select("*")
    .eq("published", true)
    .order("published_at", { ascending: false });

  if (tag) {
    query = query.contains("tags", [tag]);
  }

  const { data, error } = await query.range(from, to);

  if (error) {
    console.error("Error fetching posts:", error);
    const all = filterByTag(getAllPostsFromMd(), tag);
    return all.slice(from, from + limit);
  }

  return data as Post[];
}

export async function getTotalPostsCount(tag?: string): Promise<number> {
  if (!isSupabaseConfigured()) {
    return filterByTag(getAllPostsFromMd(), tag).length;
  }

  const supabase = createStaticClient();

  let query = supabase
    .from("posts")
    .select("*", { count: "exact", head: true })
    .eq("published", true);

  if (tag) {
    query = query.contains("tags", [tag]);
  }

  const { count, error } = await query;

  if (error) {
    console.error("Error fetching posts count:", error);
    return filterByTag(getAllPostsFromMd(), tag).length;
  }

  return count || 0;
}

/**
 * 모든 공개 포스트를 가져옵니다 (페이지네이션 없음)
 */
export async function getAllPosts(tag?: string): Promise<Post[]> {
  if (!isSupabaseConfigured()) {
    return filterByTag(getAllPostsFromMd(), tag);
  }

  const supabase = createStaticClient();

  let query = supabase
    .from("posts")
    .select("*")
    .eq("published", true)
    .order("published_at", { ascending: false });

  if (tag) {
    query = query.contains("tags", [tag]);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching all posts:", error);
    return filterByTag(getAllPostsFromMd(), tag);
  }

  return data as Post[];
}

/*
 * 블로그 목록(/blog)용 글 목록.
 * /blog 는 searchParams(page, tag)를 읽어 요청마다 서버에서 그려진다. 예전에는 그때마다 Supabase 를 네 번 부르고
 * 모든 글의 본문까지 페이지에 실어 보내(배포본 HTML 약 500KB) 메뉴를 누른 뒤 2.5초쯤 화면이 그대로였다.
 * 그래서 목록에 필요한 열만 한 번 받아 60초 동안 캐시하고, 쪽 나누기·태그 거르기·태그 목록은 받은 목록에서 계산한다.
 * 본문(content)은 목록 카드와 검색(제목·분류·요약·태그) 어디에도 쓰지 않아 null 로 둔다.
 */
const LIST_COLUMNS =
  "id, slug, title, excerpt, category, tags, featured, published, published_at, created_at, updated_at, reading_time, thumbnail_url, like_count, view_count";

const withoutContent = (posts: Post[]): Post[] => posts.map((p) => ({ ...p, content: null }));

const fetchListPosts = unstable_cache(
  async (): Promise<Post[]> => {
    const supabase = createStaticClient();
    const { data, error } = await supabase
      .from("posts")
      .select(LIST_COLUMNS)
      .eq("published", true)
      .order("published_at", { ascending: false });
    if (error) {
      console.error("Error fetching blog list:", error);
      return withoutContent(getAllPostsFromMd());
    }
    return (data ?? []).map((p) => ({ ...p, content: null }) as Post);
  },
  ["blog-list-posts"],
  { revalidate: 60, tags: ["posts"] },
);

export async function getBlogListPosts(): Promise<Post[]> {
  if (!isSupabaseConfigured()) return withoutContent(getAllPostsFromMd());
  return fetchListPosts();
}

/**
 * 모든 포스트에서 사용된 고유 태그 목록을 가져옵니다.
 */
export async function getAllTags(): Promise<string[]> {
  if (!isSupabaseConfigured()) {
    return getAllTagsFromMd();
  }

  const supabase = createStaticClient();

  const { data, error } = await supabase
    .from("posts")
    .select("tags")
    .eq("published", true);

  if (error) {
    console.error("Error fetching tags:", error);
    return getAllTagsFromMd();
  }

  const allTags = data
    .flatMap((post) => post.tags || [])
    .filter((tag): tag is string => tag !== null && tag !== undefined);

  return Array.from(new Set(allTags)).sort();
}
