// 자동 갱신되는 라이브 통계.
// `pnpm update:stats`: GitHub Actions(매일 09:00 KST) 또는 로컬 cron 이 이 파일을 덮어씁니다.
// 수동으로 손대지 마세요. 다음 갱신 사이클에 덮어쓰입니다.

export const LIVE_STATS = {
  // 확장 누적 다운로드 = Open VSX + VS Code Marketplace 합산
  extensionDownloads: 19083,
  openVsxDownloads: 17126,
  // VS Code Marketplace 는 install 1157 + update 800 합산
  vscodeMarketplaceDownloads: 1957,
  // npm 주간 다운로드 합산 (maintainer:bumpist 전체 패키지): bumpist-code(308) + @bumpist/tokens(254) + @bumpist/ui(249) + claude-distill(40)
  npmWeeklyDownloads: 851,
  lastUpdated: "2026-12-16T10:35:59.032Z",
} as const;
