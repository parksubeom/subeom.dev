// 자동 갱신되는 라이브 통계.
// `pnpm update:stats`: GitHub Actions(매일 09:00 KST) 또는 로컬 cron 이 이 파일을 덮어씁니다.
// 수동으로 손대지 마세요. 다음 갱신 사이클에 덮어쓰입니다.

export const LIVE_STATS = {
  // 확장 누적 다운로드 = Open VSX + VS Code Marketplace 합산
  extensionDownloads: 19412,
  openVsxDownloads: 17424,
  // VS Code Marketplace 는 install 1184 + update 804 합산
  vscodeMarketplaceDownloads: 1988,
  // npm 주간 다운로드 합산 (maintainer:bumpist 전체 패키지): bumpist-code(62) + claude-distill(33) + @bumpist/tokens(24) + @bumpist/ui(11)
  npmWeeklyDownloads: 130,
  lastUpdated: "2026-12-29T05:17:45.679Z",
} as const;
