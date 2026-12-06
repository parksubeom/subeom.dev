import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { ProjectDetail } from "@/entities/project/model/types";
import { LIVE_STATS } from "@/shared/config/stats";
import type {
  PortfolioEntry,
  PortfolioKind,
  PortfolioMetric,
} from "@/entities/project/model/portfolio";

/*
 * 포트폴리오는 저장소의 projects/*.md 를 원본으로 읽는다.
 *
 * Supabase 의 projects 테이블에는 타임라인에 필요한 필드(kind, metric, evidence 등)가 없다.
 * 홈 화면의 대표 프로젝트는 여전히 getProjects() 를 쓰므로 그쪽은 건드리지 않는다.
 */

const KINDS: PortfolioKind[] = ["work", "personal", "archive"];

function toTime(value: unknown): number {
  if (!value) return 0;
  const t = new Date(value as string).getTime();
  return Number.isNaN(t) ? 0 : t;
}

/*
 * 수치는 손으로 적거나(value), 매일 갱신되는 통계에서 읽는다(stat).
 * 바뀌는 숫자를 손으로 적어 두면 화면이 "매일 갱신"이라고 말하는 동안 숫자는 멈춰 있게 된다.
 */
type StatKey = keyof typeof LIVE_STATS;

function toMetric(value: unknown): PortfolioMetric | null {
  if (!value || typeof value !== "object") return null;
  const { value: v, stat, unit, label } = value as Record<string, unknown>;
  if (typeof label !== "string") return null;
  if (typeof stat === "string" && stat in LIVE_STATS) {
    const n = LIVE_STATS[stat as StatKey];
    if (typeof n !== "number") return null;
    return { value: `${n.toLocaleString("ko-KR")}${typeof unit === "string" ? unit : ""}`, label };
  }
  if (typeof v !== "string") return null;
  return { value: v, label };
}

function toStringList(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((x): x is string => typeof x === "string")
    : [];
}

let cached: PortfolioEntry[] | null = null;

function loadAll(): PortfolioEntry[] {
  // 개발 중에는 마크다운을 고치면 바로 보이도록 매번 읽는다
  if (cached && process.env.NODE_ENV === "production") return cached;

  const dir = path.join(process.cwd(), "projects");
  if (!fs.existsSync(dir)) return (cached = []);

  const entries: PortfolioEntry[] = [];
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith(".md")) continue;
    try {
      const { data } = matter(
        fs.readFileSync(path.join(dir, file), "utf-8"),
      );
      if (!data.title) continue;

      const startTime = toTime(data.start_date);
      const detail = (data.detailInfo ?? null) as ProjectDetail | null;
      const kind: PortfolioKind = KINDS.includes(data.kind)
        ? data.kind
        : "personal";

      entries.push({
        id: file.replace(/\.md$/, ""),
        title: data.title,
        description: data.description ?? null,
        summary: data.summary ?? null,
        kind,
        org: data.org ?? null,
        award: data.award ?? null,
        // 옛 원본은 "2023.02 - 2023.03" 처럼 하이픈을 쓴다. 화면에서는 범위 기호를 "~" 하나로 맞춘다.
        // 사이트 문구에는 대시(em dash, en dash)를 쓰지 않으므로 en dash 가 남은 원본도 함께 바꾼다.
        period:
          (data.period ?? detail?.period ?? null)?.replace(/\s+\p{Pd}\s+/gu, " ~ ") ?? null,
        year:
          typeof data.timeline_year === "number"
            ? data.timeline_year
            : new Date(startTime || Date.now()).getFullYear(),
        startTime,
        metric: toMetric(data.metric),
        evidence: toStringList(data.evidence),
        parent: data.parent ?? null,
        techStack: toStringList(detail?.techStack ?? data.tech_stack),
        demoUrl: data.demo_url ?? detail?.links?.demo ?? null,
        githubUrl: data.github_url ?? detail?.links?.github ?? null,
        detail,
      });
    } catch (e) {
      console.warn(`[get-portfolio] failed to parse ${file}:`, e);
    }
  }

  entries.sort((a, b) => b.startTime - a.startTime);
  return (cached = entries);
}

export interface PortfolioYear {
  year: number;
  entries: PortfolioEntry[];
}

/* 같은 해 안에서는 수상한 결과, 회사 일, 개인 작업 순으로 앞에 둔다. 같은 갈래끼리는 최신순. */
function rankInYear(e: PortfolioEntry): number {
  if (e.award) return 0;
  return { work: 1, personal: 2, archive: 3 }[e.kind];
}

/** 타임라인: 묶음의 하위 항목을 빼고, 시작한 해별로 최근 해부터 */
export function getPortfolioTimeline(): PortfolioYear[] {
  const byYear = new Map<number, PortfolioEntry[]>();
  for (const entry of loadAll()) {
    if (entry.parent) continue;
    const list = byYear.get(entry.year) ?? [];
    list.push(entry);
    byYear.set(entry.year, list);
  }
  return [...byYear.entries()]
    .sort(([a], [b]) => b - a)
    .map(([year, entries]) => ({
      year,
      entries: [...entries].sort(
        (a, b) => rankInYear(a) - rankInYear(b) || b.startTime - a.startTime,
      ),
    }));
}

/** 타임라인 순서 그대로, 그 밖의 작업을 뺀 최근 항목 */
export function getRecentWork(limit: number): PortfolioEntry[] {
  return getPortfolioTimeline()
    .flatMap(({ entries }) => entries)
    .filter((e) => e.kind !== "archive")
    .slice(0, limit);
}

export function getPortfolioEntry(id: string): PortfolioEntry | null {
  return loadAll().find((e) => e.id === id) ?? null;
}

export function getPortfolioIds(): string[] {
  return loadAll().map((e) => e.id);
}

/** 묶음 항목의 하위 항목 */
export function getPortfolioChildren(id: string): PortfolioEntry[] {
  return loadAll().filter((e) => e.parent === id);
}
