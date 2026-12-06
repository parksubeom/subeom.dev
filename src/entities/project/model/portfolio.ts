import type { ProjectDetail } from "./types";

/** 타임라인에서 항목을 구분하는 세 갈래. 점 모양이 이 값을 따른다. */
export type PortfolioKind = "work" | "personal" | "archive";

export interface PortfolioMetric {
  /** 원문 근거가 있는 수치만. 예: "10.1초 → 0.56초" */
  value: string;
  /** 무엇을 잰 수치인지. 예: "캔버스 저장 시간" */
  label: string;
}

export interface PortfolioEntry {
  id: string;
  title: string;
  description: string | null;
  /** 타임라인에서 제목 아래 붙이는 "무엇인지" 한 줄. description 에서 뽑은 명사형 문구 */
  summary: string | null;
  kind: PortfolioKind;
  /** 회사 일이면 회사명. 개인 작업이면 비워 둔다. */
  org: string | null;
  /** 수상처럼 제목 옆에 붙일 짧은 표시 */
  award: string | null;
  /** 화면에 보이는 기간 문자열. 예: "2026.03 ~ 운영 중" */
  period: string | null;
  /** 타임라인의 연도. 시작한 해. */
  year: number;
  /** 같은 해 안에서 최신순 정렬에 쓴다 */
  startTime: number;
  metric: PortfolioMetric | null;
  /** 이 작업을 적은 블로그 글 slug */
  evidence: string[];
  /** 묶음의 하위 항목이면 묶음의 id. 타임라인에는 묶음만 나온다. */
  parent: string | null;
  techStack: string[];
  demoUrl: string | null;
  githubUrl: string | null;
  detail: ProjectDetail | null;
}
