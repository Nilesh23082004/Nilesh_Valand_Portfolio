"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
  glowColor?: "violet" | "cyan" | "pink";
}

export function GlassCard({
  children,
  className,
  hoverable = true,
  glowColor = "violet",
}: GlassCardProps) {
  const glowRing =
    glowColor === "cyan"
      ? "hover:border-[#0891B2]/45 hover:shadow-[0_16px_38px_rgba(8,145,178,0.12)]"
      : glowColor === "pink"
        ? "hover:border-[#DB2777]/40 hover:shadow-[0_16px_38px_rgba(219,39,119,0.1)]"
        : "hover:border-[#6D28D9]/40 hover:shadow-[0_16px_38px_rgba(109,40,217,0.12)]";

  return (
    <div
      className={cn(
        "glass-panel relative overflow-hidden rounded-2xl",
        hoverable && "transition-all duration-300",
        hoverable && glowRing,
        className
      )}
    >
      {children}
    </div>
  );
}
