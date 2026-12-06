import { ArrowRight } from "lucide-react";
import { cn } from "@/shared/lib/utils";

/*
 * 링크 제목 끝에 화살표를 붙인다. 화살표는 제목의 마지막 낱말과 한 덩어리로 묶어,
 * 좁은 화면에서 화살표만 다음 줄로 떨어지거나 줄 끝으로 밀려나지 않게 한다.
 * 하이픈이 든 낱말(bumpist-code 같은 이름)은 하이픈에서 줄이 갈리지 않게 따로 묶는다.
 * 부모 링크에 `group` 이 있으면 hover·focus 에서 화살표가 2px 밀린다.
 */
function KeepHyphenated({ text }: { text: string }) {
  if (!text.includes("-")) return <>{text}</>;
  return (
    <>
      {text.split(/(\s+)/).map((part, i) =>
        part.includes("-") ? (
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

export function TitleWithArrow({ title, arrowClassName }: { title: string; arrowClassName?: string }) {
  const cut = title.lastIndexOf(" ");
  const head = cut === -1 ? "" : title.slice(0, cut + 1);
  const last = cut === -1 ? title : title.slice(cut + 1);
  return (
    <>
      <KeepHyphenated text={head} />
      <span className="whitespace-nowrap">
        {last}
        <ArrowRight
          aria-hidden="true"
          className={cn(
            "ml-1.5 inline size-4 align-[-0.1em] text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5 motion-reduce:transition-none",
            arrowClassName,
          )}
        />
      </span>
    </>
  );
}
