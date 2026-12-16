/*
 * 메인 "최근 활동"에 싣는 일. 최신이 위로 오게 적는다.
 * 사진은 Supabase Storage portfolio 버킷에 올린다(원본은 projects/_assets/<slug>/, 이미지 파일은 git 에 넣지 않음).
 * 문구 근거: 상장(2026년 12월 16일, 한국국토정보공사 사장, 데이터 안심구역 부문 최우수상), projects/evenly.md 의 award·summary.
 */
export type RecentActivity = {
  /** 받은 날, 연 날 (YYYY-MM-DD) */
  date: string;
  title: string;
  body: string;
  href: string;
  linkLabel: string;
  image: { src: string; alt: string; width: number; height: number };
};

const STORAGE = "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio";

export const RECENT_ACTIVITIES: RecentActivity[] = [
  {
    date: "2026-12-16",
    title: "2026 데이터+AI 혁신챌린지 최우수상",
    body: "데이터안심구역 경진대회에서 한국국토정보공사장상을 받았습니다. 경사와 계단을 반영해 언덕 동네의 이동 부담을 다시 계산한 분석입니다.",
    href: "/portfolio/evenly",
    linkLabel: "자세히 보기",
    image: {
      src: `${STORAGE}/evenly/award-ceremony-main.jpg`,
      alt: "시상식 배너 앞에서 최우수상 상장과 꽃다발을 든 박수범",
      width: 640,
      height: 800,
    },
  },
];
