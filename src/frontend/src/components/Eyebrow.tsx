import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Small mono uppercase section label used across the editorial layout. */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-mono text-[11px] font-normal uppercase tracking-[0.2em] text-muted-foreground",
        className,
      )}
    >
      {children}
    </p>
  );
}
