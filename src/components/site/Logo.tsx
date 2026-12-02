import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <img src="/brand.png" width="36" height="36" alt="" className="size-9" />
      <span className="text-base font-semibold tracking-tight text-foreground">{siteConfig.name}</span>
    </span>
  );
}
