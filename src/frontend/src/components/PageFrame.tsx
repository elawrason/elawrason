import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Shared page frame: centred max-width column with generous editorial rhythm. */
export function PageFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-5xl px-5 py-12 md:px-8 md:py-16",
        className,
      )}
    >
      {children}
    </div>
  );
}
