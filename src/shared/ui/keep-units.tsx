/*
 * 한 줄 기록 안에서 쪼개지면 읽기 어려운 덩어리를 한 줄로 묶는다(DESIGN.md The Keep-All Rule).
 * - 짧은 괄호 조건: "(3D 교구 9개 기준)", "(인증 기준 95% 이상)"
 * - 짧은 따옴표 값: "'활동 있음'"
 * - 전후 수치: "10.1초 → 0.56초", "2.5회 → 0~1회"
 * 괄호가 길면(14자 초과) 묶지 않는다. 좁은 화면에서 한 줄을 넘쳐 가로 스크롤이 생기기 때문이다.
 */
const PATTERN = /(\([^)]{1,14}\)|'[^']{1,10}'|[^\s()]+ → [^\s()]+)/g;

export function KeepUnits({ text }: { text: string }) {
  const parts = text.split(PATTERN);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="whitespace-nowrap">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}
