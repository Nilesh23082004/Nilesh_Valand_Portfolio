"use client";

import { cn } from "@/lib/utils";

interface TimelineCubeProps {
  accent?: "cyan" | "violet" | "pink";
  className?: string;
}

const ACCENT_CLASSES: Record<NonNullable<TimelineCubeProps["accent"]>, string> = {
  cyan: "border-[#0891B2]/70 bg-[#0891B2]/15 shadow-[0_0_12px_rgba(8,145,178,0.25)]",
  violet:
    "border-[#6D28D9]/75 bg-[#6D28D9]/15 shadow-[0_0_12px_rgba(109,40,217,0.28)]",
  pink: "border-[#DB2777]/70 bg-[#DB2777]/15 shadow-[0_0_12px_rgba(219,39,119,0.25)]",
};

// True 6-face CSS 3D cube rotated smoothly via GSAP ScrollTrigger on `.timeline-cube-inner`
export function TimelineCube({
  accent = "cyan",
  className,
}: TimelineCubeProps) {
  const faceClass = cn(
    "absolute inset-0 rounded-[4px] border backdrop-blur-[2px]",
    ACCENT_CLASSES[accent]
  );

  // Half size of 26px = 13px
  const half = "13px";

  return (
    <div
      aria-hidden="true"
      style={{ perspective: "420px" }}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF7F2]",
        className
      )}
    >
      <div
        style={{
          transformStyle: "preserve-3d",
          transform: "rotateX(-24deg) rotateY(32deg)",
        }}
        className="timeline-cube-inner relative h-[26px] w-[26px]"
      >
        <div
          className={faceClass}
          style={{ transform: `translateZ(${half})` }}
        />
        <div
          className={faceClass}
          style={{ transform: `rotateY(180deg) translateZ(${half})` }}
        />
        <div
          className={faceClass}
          style={{ transform: `rotateY(90deg) translateZ(${half})` }}
        />
        <div
          className={faceClass}
          style={{ transform: `rotateY(-90deg) translateZ(${half})` }}
        />
        <div
          className={faceClass}
          style={{ transform: `rotateX(90deg) translateZ(${half})` }}
        />
        <div
          className={faceClass}
          style={{ transform: `rotateX(-90deg) translateZ(${half})` }}
        />
      </div>
    </div>
  );
}
