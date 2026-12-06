"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const INTERACTIVE_SELECTOR =
  'a, button, [role="tab"], [role="button"], input, textarea, select, [data-cursor="hover"]';

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced) {
      setEnabled(false);
      document.documentElement.classList.remove("custom-cursor-active");
      return;
    }

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isHovering = false;
    let isVisible = false;
    let rafId = 0;

    const updateTransforms = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${isHovering ? 0.65 : 1})`;
        dotRef.current.style.opacity = isVisible ? "1" : "0";
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${isHovering ? 1.65 : 1})`;
        ringRef.current.style.opacity = isVisible ? "1" : "0";
        ringRef.current.style.borderColor = isHovering
          ? "rgba(8, 145, 178, 0.9)"
          : "rgba(109, 40, 217, 0.55)";
        ringRef.current.style.backgroundColor = isHovering
          ? "rgba(8, 145, 178, 0.1)"
          : "transparent";
      }

      rafId = requestAnimationFrame(updateTransforms);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        ringX = mouseX;
        ringY = mouseY;
        isVisible = true;
      }

      const target = e.target as HTMLElement | null;
      isHovering = Boolean(target?.closest(INTERACTIVE_SELECTOR));
    };

    const handleMouseLeave = () => {
      isVisible = false;
    };

    const handleMouseEnter = () => {
      isVisible = true;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    rafId = requestAnimationFrame(updateTransforms);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [prefersReduced]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Trailing ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-9 w-9 rounded-full border border-[#6D28D9]/55 opacity-0 shadow-[0_0_16px_rgba(109,40,217,0.18)] transition-[border-color,background-color,opacity] duration-200 will-change-transform"
      />
      {/* Glowing center dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2.5 w-2.5 rounded-full bg-[#0891B2] opacity-0 shadow-[0_0_10px_rgba(8,145,178,0.65),0_0_18px_rgba(109,40,217,0.45)] transition-opacity duration-200 will-change-transform"
      />
    </div>
  );
}
