// 자동 갱신되는 라이브 통계.
// `pnpm update:stats`: GitHub Actions(매일 09:00 KST) 또는 로컬 cron 이 이 파일을 덮어씁니다.
// 수동으로 손대지 마세요. 다음 갱신 사이클에 덮어쓰입니다.

export const LIVE_STATS = {
  // 확장 누적 다운로드 = Open VSX + VS Code Marketplace 합산
  extensionDownloads: 19179,
  openVsxDownloads: 17205,
  // VS Code Marketplace 는 install 1171 + update 803 합산
  vscodeMarketplaceDownloads: 1974,
  // npm 주간 다운로드 합산 (maintainer:bumpist 전체 패키지): bumpist-code(354) + @bumpist/tokens(284) + @bumpist/ui(281) + claude-distill(45)
  npmWeeklyDownloads: 964,
  lastUpdated: "2026-12-21T03:09:05.306Z",
} as const;
