"use client";

import Link from "next/link";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { PROFILE } from "@/shared/config/profile";
import { cn } from "@/shared/lib/utils";

/*
 * 연락 페이지. 연락 방법만 둔다.
 *
 * 예전 오른쪽 칸의 문단("개발은 비즈니스 문제를 푸는 가장 강력한 도구라고 믿습니다", "희열을 느낍니다",
 * "24시간 이내에 기쁜 마음으로 답장" 등)은 근거를 댈 수 없는 다짐이라 지웠다.
 * "크롬 개발자 도구 교육을 주도"는 이력서와 projects/snclab.md 어디에도 없어 함께 지웠다.
 * 일하는 방식은 소개 페이지에 근거 글과 함께 있으므로 그쪽으로 잇는다.
 */

const focusRing =
  "rounded-sm outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const accentLink = "font-medium text-[hsl(173_58%_28%)] dark:text-primary underline-offset-4 hover:underline";

/* 소개 페이지의 행과 같은 모양: 왼쪽 6.5rem 이름 칸, 오른쪽 값 */
function Row({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 py-4 sm:grid-cols-[6.5rem_1fr] sm:gap-0">
      <dt className="text-sm text-muted-foreground">{term}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 클립보드 권한이 없으면 복사만 건너뛴다. 메일 주소는 화면에 그대로 보인다.
    }
  };

  return (
    <div className="break-keep space-y-10 pb-12">
      <header className="space-y-5">
        <h1 className="text-4xl font-bold tracking-tight">Contact</h1>
        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          채용 제안이나 글에 대한 질문은 메일로 보내 주세요.
        </p>
      </header>

      <dl className="divide-y divide-border border-y border-border">
        <Row term="메일">
          <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
            <a href={PROFILE.links.email} className={cn(accentLink, focusRing)}>
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className={cn(
                "inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground motion-reduce:transition-none",
                focusRing,
              )}
            >
              {copied ? <Check aria-hidden="true" className="size-3.5" /> : <Copy aria-hidden="true" className="size-3.5" />}
              {copied ? "복사했습니다" : "주소 복사"}
            </button>
            <span role="status" className="sr-only">
              {copied ? "메일 주소를 복사했습니다" : ""}
            </span>
          </span>
        </Row>
        <Row term="전화">
          <a href={`tel:${PROFILE.phone.replace(/-/g, "")}`} className={cn("tabular-nums", accentLink, focusRing)}>
            {PROFILE.phone}
          </a>
        </Row>
        <Row term="GitHub">
          <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className={cn(accentLink, focusRing)}>
            {PROFILE.links.github.replace("https://", "")}
            <span className="sr-only"> (새 창)</span>
          </a>
        </Row>
        <Row term="지역">{PROFILE.location}</Row>
      </dl>

      <p className="text-pretty leading-relaxed text-muted-foreground">
        어떻게 일하는지는{" "}
        <Link href="/about" className={cn(accentLink, focusRing)}>
          소개
        </Link>
        에, 한 일은{" "}
        <Link href="/portfolio" className={cn(accentLink, focusRing)}>
          포트폴리오
        </Link>
        에 정리해 두었습니다.
      </p>
    </div>
  );
}
