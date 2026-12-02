import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** 桌面应用窗口外框。以 HTML/CSS 绘制，后续可整体替换为真实截图。 */
export function WindowFrame({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-window shadow-window",
        className,
      )}
    >
      <div className="flex h-9 items-center gap-2 border-b border-border bg-window-bar px-3.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </span>
        <span className="flex-1 truncate text-center text-[11px] text-muted-foreground">{title}</span>
        <span className="w-[42px]" aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}
