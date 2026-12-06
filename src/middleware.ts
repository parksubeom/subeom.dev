import { NextResponse, type NextRequest } from "next/server";
import { blogListHref } from "@/entities/post/lib/blog-href";

/*
 * 블로그 목록의 예전 쿼리 주소(/blog?tag=Vue, /blog?page=2)를 경로 주소(/blog/tag/Vue, /blog/page/2)로 넘긴다.
 * 목록을 배포할 때 미리 만들어 두려고 2026-12-06 에 주소를 경로로 바꿨다.
 *
 * next.config 의 redirects 로는 안 된다. 한글 태그(?tag=성능 최적화)를 경로에 그대로 넣어 Location 헤더가 깨지고
 * 500 이 났다(프로덕션 빌드에서 확인). 여기서는 blogListHref 가 태그를 인코딩하고, 예전 쿼리는 버린 깨끗한 주소로 보낸다.
 * matcher 의 has 조건 때문에 /blog 에 tag 나 page 쿼리가 있을 때만 실행된다. 다른 요청에는 끼어들지 않는다.
 */
export function middleware(request: NextRequest) {
  const tag = request.nextUrl.searchParams.get("tag") || undefined;
  const pageRaw = request.nextUrl.searchParams.get("page");
  const page = pageRaw && /^[1-9]\d*$/.test(pageRaw) ? Number(pageRaw) : 1;
  return NextResponse.redirect(new URL(blogListHref({ page, tag }), request.url), 308);
}

export const config = {
  matcher: [
    { source: "/blog", has: [{ type: "query", key: "tag" }] },
    { source: "/blog", has: [{ type: "query", key: "page" }] },
  ],
};
