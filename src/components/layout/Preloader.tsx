"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface Particle {
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  size: number;
  color: string;
  phase: number;
}

const COLORS = ["#6D28D9", "#0891B2", "#DB2777", "#92400E"];

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [curtainOpen, setCurtainOpen] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReduced) {
      setIsVisible(false);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    const width = 320;
    const height = 180;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const particles: Particle[] = [];

    if (canvas && ctx) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      // Offscreen canvas to sample "NV" glyph coordinates
      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext("2d");

      if (offCtx) {
        offCtx.clearRect(0, 0, width, height);
        offCtx.fillStyle = "#ffffff";
        offCtx.font = "700 124px 'Space Grotesk', system-ui, sans-serif";
        offCtx.textAlign = "center";
        offCtx.textBaseline = "middle";
        offCtx.fillText("NV", width / 2, height / 2 + 4);

        const imageData = offCtx.getImageData(0, 0, width, height).data;
        const step = 5;

        for (let y = 0; y < height; y += step) {
          for (let x = 0; x < width; x += step) {
            const alpha = imageData[(y * width + x) * 4 + 3];
            if (alpha > 140) {
              const angle = ((x * 37 + y * 13) % 360) * (Math.PI / 180);
              const radius = 110 + ((x + y) % 90);
              particles.push({
                startX: width / 2 + Math.cos(angle) * radius,
                startY: height / 2 + Math.sin(angle) * radius,
                targetX: x,
                targetY: y,
                size: ((x + y) % 3 === 0 ? 2.2 : 1.7),
                color: COLORS[(x + y) % COLORS.length],
                phase: ((x * 7 + y * 11) % 100) / 100,
              });
            }
          }
        }
      }
    }

    const duration = 1450;
    const startTime = performance.now();
    let rafId = 0;
    let revealTimer: ReturnType<typeof setTimeout> | null = null;
    let unmountTimer: ReturnType<typeof setTimeout> | null = null;

    const renderFrame = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(elapsed / duration, 1);
      // Smooth ease-out progress
      const easedT = 1 - Math.pow(1 - rawT, 3);
      const pct = Math.round(easedT * 100);
      setProgress(pct);

      if (ctx) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const localT = Math.min(Math.max((easedT - p.phase * 0.18) / 0.82, 0), 1);
          const smooth = 1 - Math.pow(1 - localT, 3);

          const x = p.startX + (p.targetX - p.startX) * smooth;
          const y = p.startY + (p.targetY - p.startY) * smooth;

          ctx.beginPath();
          ctx.arc(x, y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = 0.25 + smooth * 0.75;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = smooth > 0.85 ? 8 : 3;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
      }

      if (rawT < 1) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        revealTimer = setTimeout(() => {
          setCurtainOpen(true);
          document.body.style.overflow = prevOverflow;
          unmountTimer = setTimeout(() => {
            setIsVisible(false);
          }, 780);
        }, 220);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      if (revealTimer) clearTimeout(revealTimer);
      if (unmountTimer) clearTimeout(unmountTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [prefersReduced]);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          aria-label="Loading portfolio"
          role="status"
          initial={{ y: "0%" }}
          animate={curtainOpen ? { y: "-100%" } : { y: "0%" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#FAF7F2] px-6"
        >
          <div className="relative flex flex-col items-center">
            <canvas
              ref={canvasRef}
              className="h-[180px] w-[320px]"
              aria-hidden="true"
            />

            {/* Progress bar & counter */}
            <div className="mt-4 w-56 sm:w-64">
              <div className="mb-2 flex items-center justify-between font-mono text-xs">
                <span className="tracking-widest text-[#57534E] uppercase">
                  Initializing
                </span>
                <span className="font-semibold text-[#0891B2]">
                  {String(progress).padStart(3, "0")}%
                </span>
              </div>
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-stone-200">
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-[#6D28D9] via-[#0891B2] to-[#DB2777]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
