"use client";

import {
  Component,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents, Preload } from "@react-three/drei";
import { GlobeScene } from "./GlobeScene";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

class GlobeErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function Globe2DFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="h-72 w-72 rounded-full border border-[#6D28D9]/25 bg-gradient-to-tr from-[#6D28D9]/10 via-[#0891B2]/10 to-transparent" />
      <div className="absolute h-52 w-52 rounded-full border border-dashed border-[#0891B2]/30" />
      <span className="absolute translate-x-6 -translate-y-4 rounded-lg border border-[#0891B2]/45 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0E7490] shadow-sm">
        Ahmedabad, India
      </span>
    </div>
  );
}

export function GlobeCanvas() {
  const { mounted, isMobile, prefersReducedMotion, shouldUse2DFallback } =
    useDeviceCapabilities();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!mounted || shouldUse2DFallback) {
    return (
      <div ref={containerRef} className="h-full w-full">
        <Globe2DFallback />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none relative h-full w-full select-none"
    >
      <GlobeErrorBoundary fallback={<Globe2DFallback />}>
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          camera={{ position: [0, 0, 5.4], fov: 44 }}
          frameloop={prefersReducedMotion || !inView ? "demand" : "always"}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <AdaptiveDpr pixelated />
          <AdaptiveEvents />
          <Suspense fallback={null}>
            <GlobeScene reducedMotion={prefersReducedMotion} />
            <Preload all />
          </Suspense>
        </Canvas>
      </GlobeErrorBoundary>
    </div>
  );
}
