import { cn } from "@/lib/utils";

/** 产品界面示意中的统一「示例数据」标注 */
export function SampleTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-md border border-dashed border-amber-ink/40 bg-amber-soft px-1.5 py-0.5 text-[10px] font-medium leading-none text-amber-ink",
        className,
      )}
    >
      示例数据
    </span>
  );
}
