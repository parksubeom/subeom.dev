import { RESUME } from "@/shared/config/resume";

/** 저장소 파일의 Last-Modified를 읽어 "갱신일"로 보여 준다. 60초마다 다시 읽는다. 실패하면 날짜 없이 링크만 둔다. */
async function getResumeUpdatedAt(): Promise<Date | null> {
  try {
    const res = await fetch(RESUME.objectUrl, { method: "HEAD", next: { revalidate: 60 } });
    if (!res.ok) return null;
    const lastModified = res.headers.get("last-modified");
    return lastModified ? new Date(lastModified) : null;
  } catch {
    return null;
  }
}

/** 서버(UTC)에서 그려도 한국 날짜로 보이게 한다 */
function formatKstDate(d: Date) {
  const parts = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(d);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}.${get("month")}.${get("day")}`;
}

/**
 * 연락처 줄에 넣는 이력서 링크. 링크 모양은 그 줄의 다른 링크와 같은 className을 받아 맞춘다.
 * <a>를 쓴다. next/link는 라우트 핸들러를 미리 불러오려 하기 때문이다.
 */
export async function ResumeLink({ className }: { className?: string }) {
  const updatedAt = await getResumeUpdatedAt();
  return (
    <span className="inline-flex items-baseline gap-1.5">
      <a href={RESUME.path} className={className}>
        이력서 PDF
      </a>
      {updatedAt && (
        <span className="text-xs tabular-nums text-muted-foreground">
          <time dateTime={updatedAt.toISOString()}>{formatKstDate(updatedAt)}</time> 갱신
        </span>
      )}
    </span>
  );
}
