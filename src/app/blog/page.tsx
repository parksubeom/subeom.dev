import { SITE_URL } from "@/shared/config/site";
import { BlogList } from "./_list/blog-list";

// 쿼리를 읽지 않아 배포할 때 미리 만들어지고, 60초마다 다시 만든다(ISR)
export const revalidate = 60;

export const metadata = {
  title: "Blog",
  description: "박수범이 일하면서 재 보고 고친 것과 만들면서 배운 것을 적는 블로그입니다.",
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
};

export default function BlogPage() {
  return <BlogList page={1} />;
}
