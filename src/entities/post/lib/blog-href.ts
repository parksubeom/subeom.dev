/**
 * 블로그 목록 주소. 쪽 번호와 태그를 쿼리(?page=, ?tag=) 대신 경로에 담는다.
 *   /blog, /blog/page/2, /blog/tag/Vue, /blog/tag/Vue/page/2
 * 경로로 두면 모든 목록 페이지를 배포할 때 미리 만들어 둘 수 있어, 다른 메뉴처럼 누르는 즉시 열린다(2026-12-06).
 * 예전 쿼리 주소는 next.config.mjs 의 redirects 가 새 주소로 넘긴다.
 */
export function blogListHref({ page = 1, tag }: { page?: number; tag?: string | null } = {}): string {
  const base = tag ? `/blog/tag/${encodeURIComponent(tag)}` : "/blog";
  return page > 1 ? `${base}/page/${page}` : base;
}
