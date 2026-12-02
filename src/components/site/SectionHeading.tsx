import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className="text-sm font-medium tracking-[0.18em] text-sage-deep">{eyebrow}</p>}
      <h2 className="text-balance-cjk mt-3 font-display text-[1.75rem] font-semibold leading-snug text-foreground sm:text-4xl sm:leading-snug">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-8 text-muted-foreground">{description}</p>
      )}
    </Reveal>
  );
}
