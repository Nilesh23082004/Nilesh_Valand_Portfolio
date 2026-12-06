import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GlowBadgeProps {
  children: ReactNode;
  accent?: "violet" | "cyan" | "pink";
  className?: string;
}

const ACCENT_MAP = {
  violet:
    "border-[#6D28D9]/25 bg-[#6D28D9]/10 text-[#5B21B6] shadow-[0_4px_16px_rgba(109,40,217,0.08)]",
  cyan: "border-[#0891B2]/25 bg-[#0891B2]/10 text-[#0E7490] shadow-[0_4px_16px_rgba(8,145,178,0.08)]",
  pink: "border-[#DB2777]/25 bg-[#DB2777]/10 text-[#BE185D] shadow-[0_4px_16px_rgba(219,39,119,0.08)]",
};

export function GlowBadge({
  children,
  accent = "cyan",
  className,
}: GlowBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-xs font-medium tracking-wide",
        ACCENT_MAP[accent],
        className
      )}
    >
      {children}
    </span>
  );
}
