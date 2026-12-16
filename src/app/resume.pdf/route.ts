import { NextResponse } from "next/server";
import { RESUME } from "@/shared/config/resume";

/**
 * /resume.pdf → 저장소의 최신 이력서 PDF로 넘긴다.
 * download 값을 붙이면 Supabase가 첨부 파일 헤더를 달아 주므로 브라우저가 파일로 내려받는다.
 */
export function GET() {
  const url = `${RESUME.objectUrl}?download=${encodeURIComponent(RESUME.fileName)}`;
  return NextResponse.redirect(url, {
    status: 307,
    headers: { "Cache-Control": "no-store" },
  });
}
