// scripts/update-stats.ts
//
// Skills Panel (Open VSX + VS Code Marketplace) · claude-distill (npm) 의
// 실시간 통계를 수집해 프로젝트 마크다운 + 블로그 글의 수치를 자동 갱신합니다.
//
// 실행:  pnpm update:stats
//
// 이후 변경된 파일은 자동으로 `pnpm sync:projects` + `pnpm sync:posts` 도 트리거합니다.
// CI(GitHub Actions) 등에서는 `SKIP_SUPABASE_SYNC=1` 로 동기화만 건너뛸 수 있습니다.

import fs from "fs";
import path from "path";
import { execSync } from "child_process";

interface SkillsPanelStats {
  downloadCount: number;
  averageRating: number;
  reviewCount: number;
  version: string;
}

interface MarketplaceStats {
  // VS Code Marketplace 는 '신규 설치'와 '업데이트 설치'를 분리 집계합니다.
  // Open VSX 의 downloadCount(= .vsix 다운로드 총량)와 같은 축으로 맞추려면
  // install + updateCount 를 더해야 합니다. (shields.io 의 downloads 배지와 동일 규칙)
  installs: number;
  updateCount: number;
  downloadCount: number;
  version: string;
}

interface DistillStats {
  version: string;
  weeklyDownloads: number;
  unpackedSize: number;
  fileCount: number;
}

interface BumpistStats {
  version: string;
  weeklyDownloads: number;
  unpackedSize: number;
  fileCount: number;
}

async function fetchSkillsPanel(): Promise<SkillsPanelStats> {
  const url = "https://open-vsx.org/api/parksubeom/claude-skills-panel";
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Open VSX fetch failed: ${res.status}`);
  const data = await res.json();
  return {
    downloadCount: data.downloadCount,
    averageRating: data.averageRating,
    reviewCount: data.reviewCount,
    version: data.version,
  };
}

// VS Code Marketplace 는 공개 REST API 가 없어 gallery extensionquery(POST)를 사용합니다.
// flags 914 = IncludeVersions | IncludeStatistics | ... (통계 포함 조회)
async function fetchVsCodeMarketplace(): Promise<MarketplaceStats> {
  const res = await fetch(
    "https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery",
    {
      method: "POST",
      headers: {
        Accept: "application/json;api-version=3.0-preview.1",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        filters: [
          {
            // filterType 7 = ExtensionName (publisher.extension 정확 일치)
            criteria: [
              { filterType: 7, value: "parksubeom.claude-skills-panel" },
            ],
            pageNumber: 1,
            pageSize: 1,
          },
        ],
        flags: 914,
      }),
    },
  );
  if (!res.ok)
    throw new Error(`VS Code Marketplace fetch failed: ${res.status}`);
  const data = await res.json();
  const ext = data?.results?.[0]?.extensions?.[0];
  if (!ext) throw new Error("VS Code Marketplace: extension not found");

  const stat = (name: string) =>
    (
      ext.statistics as { statisticName: string; value: number }[] | undefined
    )?.find((s) => s.statisticName === name)?.value ?? 0;

  const installs = Math.round(stat("install"));
  const updateCount = Math.round(stat("updateCount"));

  return {
    installs,
    updateCount,
    downloadCount: installs + updateCount,
    version: ext.versions?.[0]?.version ?? "",
  };
}

// npm 패키지 하나의 최신 버전 · 주간 다운로드 · 언팩 크기/파일 수 수집 (공용)
async function fetchNpmStats(pkg: string): Promise<{
  version: string;
  weeklyDownloads: number;
  unpackedSize: number;
  fileCount: number;
}> {
  const regRes = await fetch(`https://registry.npmjs.org/${pkg}`);
  if (!regRes.ok)
    throw new Error(`npm registry fetch failed (${pkg}): ${regRes.status}`);
  const reg = await regRes.json();
  const latest = reg["dist-tags"].latest;
  const dist = reg.versions[latest].dist;

  const dlRes = await fetch(
    `https://api.npmjs.org/downloads/point/last-week/${pkg}`,
  );
  if (!dlRes.ok)
    throw new Error(`npm downloads fetch failed (${pkg}): ${dlRes.status}`);
  const dl = await dlRes.json();

  return {
    version: latest,
    weeklyDownloads: dl.downloads,
    unpackedSize: dist.unpackedSize,
    fileCount: dist.fileCount,
  };
}

async function fetchDistill(): Promise<DistillStats> {
  return fetchNpmStats("claude-distill");
}

async function fetchBumpist(): Promise<BumpistStats> {
  return fetchNpmStats("bumpist-code");
}

// maintainer:bumpist 의 모든 npm 패키지 주간 다운로드 합산 (자동. 새 패키지도 손 안 대고 포함).
// 검색/다운로드 API 실패 시 fallback(알려진 패키지) 합산으로 degrade 해 통계 갱신이 깨지지 않게 함.
async function fetchNpmWeeklyTotal(
  fallback: { name: string; weekly: number }[],
): Promise<{ total: number; breakdown: { name: string; weekly: number }[] }> {
  const finalize = (breakdown: { name: string; weekly: number }[]) => {
    const sorted = [...breakdown].sort((a, b) => b.weekly - a.weekly);
    return { total: sorted.reduce((s, b) => s + b.weekly, 0), breakdown: sorted };
  };
  try {
    const searchRes = await fetch(
      "https://registry.npmjs.org/-/v1/search?text=maintainer:bumpist&size=100",
    );
    if (!searchRes.ok) throw new Error(`npm search failed: ${searchRes.status}`);
    const search = await searchRes.json();
    const names: string[] = (search.objects ?? []).map(
      (o: { package: { name: string } }) => o.package.name,
    );
    if (names.length === 0) throw new Error("npm search returned 0 packages");

    const breakdown = await Promise.all(
      names.map(async (name) => {
        const dlRes = await fetch(
          `https://api.npmjs.org/downloads/point/last-week/${name}`,
        );
        if (!dlRes.ok)
          throw new Error(`npm downloads failed (${name}): ${dlRes.status}`);
        const dl = await dlRes.json();
        return { name, weekly: dl.downloads as number };
      }),
    );
    return finalize(breakdown);
  } catch (err) {
    console.warn(
      `⚠️  npm 전체 합산 실패. 알려진 패키지로 fallback: ${(err as Error).message}`,
    );
    return finalize(fallback);
  }
}

// 천 단위 콤마 포맷
const fmt = (n: number) => n.toLocaleString("en-US");

type Replacement = { pattern: RegExp; replace: string };

// === 치환 규칙 ===
function buildReplacements(
  sp: SkillsPanelStats,
  mp: MarketplaceStats,
  di: DistillStats,
  bp: BumpistStats,
): {
  [filepath: string]: Replacement[];
} {
  // 확장 다운로드 = Open VSX + VS Code Marketplace 합산
  const total = fmt(sp.downloadCount + mp.downloadCount);
  const breakdown = `Open VSX ${fmt(sp.downloadCount)} + VS Code Marketplace ${fmt(mp.downloadCount)}`;

  return {
    "projects/claude-skills-panel.md": [
      // description 의 "누적 X,XXX 다운로드(Open VSX + VS Code Marketplace)".
      // 2026-12-06 문구 정리로 괄호 앞 공백이 빠졌다. 예전 모양도 함께 받고, 새 모양으로 쓴다.
      {
        pattern: /누적 [\d,]+(\+)? 다운로드 ?\(Open VSX \+ VS Code Marketplace\)/g,
        replace: `누적 ${total} 다운로드(Open VSX + VS Code Marketplace)`,
      },
      // 성과 섹션의 합산 + 평점 라인: "누적 X 다운로드, 평점 Y/5.0 (Open VSX A + VS Code Marketplace B)"
      {
        pattern:
          /누적 [\d,]+ 다운로드, 평점 [\d.]+\/5\.0 \(Open VSX [\d,]+ \+ VS Code Marketplace [\d,]+\)/g,
        replace: `누적 ${total} 다운로드, 평점 ${sp.averageRating}/5.0 (${breakdown})`,
      },
      // 예전 모양(굵게, 가운뎃점). 문구 정리 전 파일이 들어와도 갱신되도록 남겨 둔다.
      {
        pattern:
          /\*\*누적 [\d,]+ 다운로드 · 평점 [\d.]+\/5\.0\*\* \(Open VSX [\d,]+ \+ VS Code Marketplace [\d,]+\)/g,
        replace: `누적 ${total} 다운로드, 평점 ${sp.averageRating}/5.0 (${breakdown})`,
      },
    ],
    "projects/claude-distill.md": [
      // description 의 의존성/크기/주간 다운로드
      {
        pattern: /의존성 0개 · \d+(\.\d+)?KB/g,
        replace: `의존성 0개 · ${Math.round(di.unpackedSize / 1024)}KB`,
      },
      // 성과 섹션의 npm 다운로드. "첫 배포 후 3일 만에 주간 233 다운로드"는 쓴 시점(2026-05)의 기록이라 건드리지 않는다
      {
        pattern: /(?<!3일 만에 )주간 \d+ 다운로드/g,
        replace: `주간 ${di.weeklyDownloads} 다운로드`,
      },
      // 언팩 크기/파일 수
      {
        pattern: /언팩 크기 [\d.]+ KB · \d+ 파일/g,
        replace: `언팩 크기 ${(di.unpackedSize / 1024).toFixed(1)} KB · ${di.fileCount} 파일`,
      },
      {
        pattern: /언팩 크기 [\d.]+ KB \(\d+ 파일, 의존성 0개\)/g,
        replace: `언팩 크기 ${(di.unpackedSize / 1024).toFixed(1)} KB (${di.fileCount} 파일, 의존성 0개)`,
      },
      // 2026-12-06 문구 정리 뒤의 모양: "언팩 크기 61.4KB, 파일 13개"
      {
        pattern: /언팩 크기 [\d.]+KB, 파일 \d+개/g,
        replace: `언팩 크기 ${(di.unpackedSize / 1024).toFixed(1)}KB, 파일 ${di.fileCount}개`,
      },
      // version
      {
        pattern: /v\d+\.\d+\.\d+ npm 정식 배포/g,
        replace: `v${di.version} npm 정식 배포`,
      },
      // 2026-12-06 문구 정리 뒤의 모양: "npm에 v0.4.1 정식 배포"
      {
        pattern: /npm에 v\d+\.\d+\.\d+ 정식 배포/g,
        replace: `npm에 v${di.version} 정식 배포`,
      },
      {
        pattern: /npm v\d+\.\d+\.\d+/g,
        replace: `npm v${di.version}`,
      },
    ],
    "projects/bumpist-code.md": [
      // description / period 의 npm 버전
      {
        pattern: /npm v\d+\.\d+\.\d+/g,
        replace: `npm v${bp.version}`,
      },
      // period · 성과의 주간 다운로드
      {
        pattern: /주간 [\d,]+ 다운로드/g,
        replace: `주간 ${fmt(bp.weeklyDownloads)} 다운로드`,
      },
      // period 의 언팩 크기 (· 223KB))
      {
        pattern: /· \d+KB\)/g,
        replace: `· ${Math.round(bp.unpackedSize / 1024)}KB)`,
      },
      // 성과 섹션의 언팩 크기 (언팩 크기 223KB)
      {
        pattern: /언팩 크기 \d+KB/g,
        replace: `언팩 크기 ${Math.round(bp.unpackedSize / 1024)}KB`,
      },
    ],
    "posts/claude-skills-panel-build-story.md": [
      // 2026-12-06 문구 정리 뒤의 모양: "확장 누적 X 다운로드 (글 작성 시점, Open VSX A + VS Code Marketplace B)"
      {
        pattern: /확장 누적 [\d,]+ 다운로드 \(글 작성 시점, [^)]*\)/g,
        replace: `확장 누적 ${total} 다운로드 (글 작성 시점, ${breakdown})`,
      },
      // 예전 모양(굵게, 가운뎃점)
      {
        pattern: /\*\*확장 누적 [\d,]+ 다운로드\*\* \([^)]*\)/g,
        replace: `확장 누적 ${total} 다운로드 (글 작성 시점, ${breakdown})`,
      },
    ],
    "posts/claude-distill-build-story.md": [
      // "첫 배포 3일 만에 주간 233 다운로드"(excerpt, 본문)는 쓴 시점의 기록이라 건드리지 않는다
      {
        pattern: /(?<!3일 만에 )주간 \d+ 다운로드/g,
        replace: `주간 ${di.weeklyDownloads} 다운로드`,
      },
      {
        pattern: /(?<!3일 만에 )\*\*주간 \d+ 다운로드\*\*/g,
        replace: `**주간 ${di.weeklyDownloads} 다운로드**`,
      },
      {
        pattern: /v\d+\.\d+\.\d+ npm 정식 배포/g,
        replace: `v${di.version} npm 정식 배포`,
      },
    ],
  };
}

async function main() {
  console.log("📡 통계 수집 중...\n");
  const [sp, mp, di, bp] = await Promise.all([
    fetchSkillsPanel(),
    fetchVsCodeMarketplace(),
    fetchDistill(),
    fetchBumpist(),
  ]);

  const extensionDownloads = sp.downloadCount + mp.downloadCount;

  console.log("=== Claude Code Skills Panel (Open VSX) ===");
  console.log(`  downloads: ${fmt(sp.downloadCount)}`);
  console.log(`  rating: ${sp.averageRating}/5.0 (${sp.reviewCount} review)`);
  console.log(`  version: ${sp.version}\n`);

  console.log("=== Claude Code Skills Panel (VS Code Marketplace) ===");
  console.log(
    `  downloads: ${fmt(mp.downloadCount)} (install ${fmt(mp.installs)} + update ${fmt(mp.updateCount)})`,
  );
  console.log(`  version: ${mp.version}\n`);

  console.log("=== 확장 합산 ===");
  console.log(
    `  Open VSX ${fmt(sp.downloadCount)} + Marketplace ${fmt(mp.downloadCount)} = ${fmt(extensionDownloads)}\n`,
  );

  console.log("=== claude-distill (npm) ===");
  console.log(`  version: ${di.version}`);
  console.log(`  weekly: ${di.weeklyDownloads}`);
  console.log(`  size: ${(di.unpackedSize / 1024).toFixed(1)} KB · ${di.fileCount} files\n`);

  console.log("=== bumpist-code (npm) ===");
  console.log(`  version: ${bp.version}`);
  console.log(`  weekly: ${bp.weeklyDownloads}`);
  console.log(`  size: ${(bp.unpackedSize / 1024).toFixed(1)} KB · ${bp.fileCount} files\n`);

  // 홈 히어로 'npm weekly' 타일 = bumpist 계정 전체 패키지 주간 다운로드 합산
  const npm = await fetchNpmWeeklyTotal([
    { name: "claude-distill", weekly: di.weeklyDownloads },
    { name: "bumpist-code", weekly: bp.weeklyDownloads },
  ]);
  const npmBreakdown = npm.breakdown.map((b) => `${b.name}(${b.weekly})`).join(" + ");
  console.log("=== npm weekly 합산 (maintainer:bumpist 전체) ===");
  console.log(`  ${npmBreakdown} = ${npm.total}\n`);

  // 라이브 통계 config 파일을 매번 덮어씀 (Hero 컴포넌트가 import).
  const statsTs = path.join(
    process.cwd(),
    "src/shared/config/stats.ts",
  );
  const statsContent = `// 자동 갱신되는 라이브 통계.
// \`pnpm update:stats\`: GitHub Actions(매일 09:00 KST) 또는 로컬 cron 이 이 파일을 덮어씁니다.
// 수동으로 손대지 마세요. 다음 갱신 사이클에 덮어쓰입니다.

export const LIVE_STATS = {
  // 확장 누적 다운로드 = Open VSX + VS Code Marketplace 합산
  extensionDownloads: ${extensionDownloads},
  openVsxDownloads: ${sp.downloadCount},
  // VS Code Marketplace 는 install ${mp.installs} + update ${mp.updateCount} 합산
  vscodeMarketplaceDownloads: ${mp.downloadCount},
  // npm 주간 다운로드 합산 (maintainer:bumpist 전체 패키지): ${npmBreakdown}
  npmWeeklyDownloads: ${npm.total},
  lastUpdated: "${new Date().toISOString()}",
} as const;
`;
  let statsFileUpdated = false;
  if (fs.existsSync(statsTs)) {
    const prev = fs.readFileSync(statsTs, "utf-8");
    if (prev !== statsContent) {
      fs.writeFileSync(statsTs, statsContent);
      statsFileUpdated = true;
      console.log("✅ src/shared/config/stats.ts  (live stats 갱신)");
    }
  }

  const replacements = buildReplacements(sp, mp, di, bp);
  const root = process.cwd();
  const changed: string[] = [];

  for (const [rel, rules] of Object.entries(replacements)) {
    const fp = path.join(root, rel);
    if (!fs.existsSync(fp)) {
      console.warn(`⚠️  ${rel} 없음, skip`);
      continue;
    }
    const original = fs.readFileSync(fp, "utf-8");
    let updated = original;
    for (const { pattern, replace } of rules) {
      updated = updated.replace(pattern, replace);
    }
    if (updated !== original) {
      fs.writeFileSync(fp, updated);
      const diff = original
        .split("\n")
        .filter((line, i) => line !== updated.split("\n")[i]).length;
      console.log(`✅ ${rel}  (${diff}줄 변경)`);
      changed.push(rel);
    } else {
      console.log(`-- ${rel}  변경 없음`);
    }
  }

  if (changed.length === 0) {
    if (statsFileUpdated) {
      console.log(
        "\n🎉 히어로용 src/shared/config/stats.ts 만 갱신되었습니다. (projects/posts 마크다운은 이미 동일 수치)",
      );
      console.log("\n   git add src/shared/config/stats.ts");
      console.log(
        `   git commit -m "chore(stats): live stats (extension ${fmt(extensionDownloads)}, npm weekly ${di.weeklyDownloads})"`,
      );
      console.log("   git push origin main");
    } else {
      console.log("\n🎉 모든 수치가 이미 최신입니다. (stats.ts 포함)");
    }
    return;
  }

  const skipSync =
    process.env.SKIP_SUPABASE_SYNC === "1" ||
    process.env.SKIP_SUPABASE_SYNC === "true";

  // 자동 sync
  const needsProjectSync = changed.some((p) => p.startsWith("projects/"));
  const needsPostSync = changed.some((p) => p.startsWith("posts/"));

  if (skipSync && (needsProjectSync || needsPostSync)) {
    console.log(
      "\n⚠️  SKIP_SUPABASE_SYNC=1: Supabase 동기화는 건너뜁니다. DB 반영이 필요하면 로컬에서 pnpm sync:projects / sync:posts 를 실행하세요.",
    );
  } else {
    console.log("\n🔄 Supabase 동기화...");
    if (needsProjectSync) {
      execSync("pnpm sync:projects", { stdio: "inherit" });
    }
    if (needsPostSync) {
      execSync("pnpm sync:posts", { stdio: "inherit" });
    }
  }

  const gitAddPaths = [
    ...(statsFileUpdated ? ["src/shared/config/stats.ts"] : []),
    ...changed,
  ];
  console.log("\n🎉 완료. 변경된 파일을 commit 하면 라이브에도 반영됩니다.");
  console.log("\n   git add " + gitAddPaths.join(" "));
  console.log(
    `   git commit -m "chore(stats): 통계 자동 갱신 (extension ${fmt(extensionDownloads)}, npm v${di.version} weekly ${di.weeklyDownloads})"`,
  );
  console.log("   git push origin main");
}

main().catch((err) => {
  console.error("❌ 실패:", err.message);
  process.exit(1);
});
