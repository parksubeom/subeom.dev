import { AboutPage } from "@/widgets/about"
import { Metadata } from "next"
import { SITE_URL } from "@/shared/config/site"

export const metadata: Metadata = {
  title: "About | 박수범",
  description: "프론트엔드 개발자 박수범의 경력과 일하는 방식, 수상과 교육을 정리했습니다.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
}

export default function About() {
  return <AboutPage />
}
