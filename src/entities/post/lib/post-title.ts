/**
 * 블로그 제목 앞에 분류를 대괄호로 붙인다. 예: "[성능 개선 / Vue] 썸네일 캡처를 바꿔 ..."
 * 분류는 글 frontmatter 의 category 에서 온다(사용자 요청, 2026-12-06). 분류가 없으면 제목만.
 * 블로그 목록, 글 상세, 메인 "최근 글", 글 페이지의 <title> 에 같은 모양으로 쓴다.
 */
export function postTitle(post: { title: string; category?: string | null }): string {
  return post.category ? `[${post.category}] ${post.title}` : post.title;
}
