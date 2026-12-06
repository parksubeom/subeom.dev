export const PROFILE = {
  name: "박수범",
  role: "Frontend Developer",
  email: "bumpi5778@gmail.com",
  phone: "010-8109-0731",
  location: "서울",

  links: {
    github: "https://github.com/parksubeom",
    threads: "https://www.threads.net/@water_bum_2",
    email: "mailto:bumpi5778@gmail.com",
  },

  education: [
    { type: "university", name: "전남대학교" },
    { type: "bootcamp", name: "항해 플러스" },
  ],

  skills: [
    "React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS", "Pinia", "Supabase", "Framer Motion",
  ],
} as const;
