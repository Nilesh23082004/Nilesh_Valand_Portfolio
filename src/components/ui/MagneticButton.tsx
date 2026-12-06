"use client";

import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  target,
  rel,
  download,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles = cn(
    "relative inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-medium transition-all duration-300 cursor-pointer select-none",
    variant === "primary"
      ? "bg-gradient-to-r from-[#6D28D9] via-[#5B21B6] to-[#0891B2] text-white shadow-[0_10px_26px_rgba(109,40,217,0.28)] hover:shadow-[0_14px_32px_rgba(8,145,178,0.32)] hover:brightness-110"
      : "glass-panel border border-stone-300 text-[#1C1917] hover:border-[#0891B2] hover:text-[#0891B2] hover:shadow-[0_10px_24px_rgba(8,145,178,0.14)]",
    className
  );

  const innerStyle = prefersReduced
    ? undefined
    : {
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 0.1s linear",
      };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
      style={innerStyle}
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          download={download}
          aria-label={ariaLabel}
          className={baseStyles}
        >
          {children}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          aria-label={ariaLabel}
          className={baseStyles}
        >
          {children}
        </button>
      )}
    </div>
  );
}
