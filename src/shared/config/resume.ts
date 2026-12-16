/**
 * 내려받는 이력서 PDF.
 *
 * - 파일은 Supabase Storage `portfolio/resume/resume.pdf` 한 곳에만 둔다. 새 판을 올리면 같은 경로를 덮어쓴다.
 * - 사이트에서는 항상 `/resume.pdf`로 링크한다. 이 경로가 저장소 파일로 넘겨 주므로 메일에 붙인 주소도 늘 최신판을 받는다.
 * - 새 판 올리기: `npm run upload:resume` (기본값은 ../bumpist-resume/dist 에서 가장 최근 패스트뷰판 PDF)
 */
const STORAGE = "https://kndxpccohandhwfcotyh.supabase.co/storage/v1/object/public/portfolio";

export const RESUME = {
  /** 사이트 안 고정 주소 */
  path: "/resume.pdf",
  /** 저장소 안 경로(업로드 스크립트가 쓴다) */
  objectPath: "resume/resume.pdf",
  /** 공개 파일 주소 */
  objectUrl: `${STORAGE}/resume/resume.pdf`,
  /** 내려받을 때 쓰는 파일 이름 */
  fileName: "박수범_이력서.pdf",
} as const;
