// 이력서 PDF를 Supabase Storage `portfolio/resume/resume.pdf`에 덮어 올린다.
// 사이트의 /resume.pdf 와 "이력서 PDF" 링크는 이 파일을 가리키므로, 올린 뒤 1분 안에 새 판이 내려받아진다.
//
// 사용법:
//   npm run upload:resume                      → ../bumpist-resume/dist 에서 가장 최근 "박수범-fastview-*.pdf"
//   npm run upload:resume -- <PDF 경로>         → 그 파일
//
// .env.local 의 NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY 를 쓴다. 키는 출력하지 않는다.

import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local", quiet: true });

const BUCKET = "portfolio";
const OBJECT_PATH = "resume/resume.pdf";
const DEFAULT_DIR = path.resolve("..", "bumpist-resume", "dist");
const DEFAULT_PREFIX = "박수범-fastview-";

function pickDefaultPdf(): string | null {
  if (!fs.existsSync(DEFAULT_DIR)) return null;
  const candidates = fs
    .readdirSync(DEFAULT_DIR)
    .filter((f) => f.startsWith(DEFAULT_PREFIX) && f.endsWith(".pdf"))
    .map((f) => path.join(DEFAULT_DIR, f))
    .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
  return candidates[0] ?? null;
}

async function main() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) {
    console.error("❌ .env.local 의 SUPABASE 환경변수를 확인하세요.");
    process.exit(1);
  }

  const file = process.argv[2] ? path.resolve(process.argv[2]) : pickDefaultPdf();
  if (!file || !fs.existsSync(file)) {
    console.error(`❌ 올릴 PDF가 없습니다. 경로를 넘기거나 ${DEFAULT_DIR} 에 ${DEFAULT_PREFIX}*.pdf 를 만들어 주세요.`);
    process.exit(1);
  }
  const bytes = fs.readFileSync(file);
  if (bytes.subarray(0, 5).toString() !== "%PDF-") {
    console.error(`❌ PDF 파일이 아닙니다: ${file}`);
    process.exit(1);
  }

  const supabase = createClient(supabaseUrl, serviceKey);
  const { error } = await supabase.storage.from(BUCKET).upload(OBJECT_PATH, bytes, {
    contentType: "application/pdf",
    upsert: true,
    // 같은 경로를 덮어쓰므로 캐시는 짧게 둔다
    cacheControl: "60",
  });
  if (error) {
    console.error(`❌ 올리기 실패: ${error.message}`);
    process.exit(1);
  }

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(OBJECT_PATH);
  console.log(`✅ ${path.basename(file)} (${Math.round(bytes.length / 1024)}KB) → ${data.publicUrl}`);
}

main();
