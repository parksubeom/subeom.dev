import { HomeIntro } from "@/widgets/home/ui/home-intro";
import { RecentActivities, RecentPosts, RecentWork } from "@/widgets/home/ui/recent-records";
import { RECENT_ACTIVITIES } from "@/shared/config/recent-activities";
import { getRecentWork } from "@/entities/project/api/get-portfolio";
import { getRecentPosts } from "@/entities/post/api/get-recent-posts";
import { SITE_URL, SITE_NAME } from "@/shared/config/site";
import { PROFILE } from "@/shared/config/profile";

// 60초 ISR. 최신 글이 DB 에서 오므로 주기적으로 다시 만든다
export const revalidate = 60;

export default async function Home() {
  const recentWork = getRecentWork(3);
  const recentPosts = await getRecentPosts(3);

  // Person JSON-LD 구조화된 데이터. 설명은 첫 화면 문장과 같게 둔다(근거는 home-intro.tsx 주석)
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    alternateName: ["Subeom Park", SITE_NAME, "subeomdev"],
    jobTitle: PROFILE.role,
    description:
      "사용자 경험과 서비스의 목표를 함께 놓고 판단하는 프론트엔드 개발자. 성능을 구간별로 재서 고치고, 서버 응답과 화면 상태를 맞추고, 웹 접근성을 진단하고 개선하며, AI 코딩 도구를 팀의 작업 절차로 만든다.",
    email: PROFILE.email,
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    sameAs: [PROFILE.links.github],
    knowsAbout: [
      "Frontend Development",
      "React",
      "Next.js",
      "TypeScript",
      "Web Development",
      "Web Accessibility",
      "Web Performance Optimization",
      "AI-Augmented Development",
    ],
    alumniOf: PROFILE.education.map((edu) => ({
      "@type":
        edu.type === "university" ? "CollegeOrUniversity" : "EducationalOrganization",
      name: edu.name,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <div className="break-keep space-y-16 pb-12 sm:pt-6">
        <HomeIntro />
        <RecentActivities activities={RECENT_ACTIVITIES} />
        <RecentWork entries={recentWork} />
        <RecentPosts posts={recentPosts} />
      </div>
    </>
  );
}
