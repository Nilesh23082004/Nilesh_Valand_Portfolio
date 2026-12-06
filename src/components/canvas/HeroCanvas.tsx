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
import { NeuralCoreScene } from "./NeuralCoreScene";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

class WebGLErrorBoundary extends Component<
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

function Hero2DFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div className="absolute right-[8%] h-80 w-80 rounded-full bg-gradient-to-tr from-[#7C3AED]/35 via-[#22D3EE]/25 to-[#F472B6]/20 blur-[120px] sm:h-[420px] sm:w-[420px]" />
      <div className="absolute right-[14%] hidden h-64 w-64 rounded-full border border-[#22D3EE]/25 shadow-[0_0_80px_rgba(124,58,237,0.3)] md:block" />
      <div className="absolute right-[18%] hidden h-44 w-44 rotate-45 rounded-full border border-[#7C3AED]/30 md:block" />
    </div>
  );
}

export function HeroCanvas() {
  const {
    mounted,
    isMobile,
    prefersReducedMotion,
    shouldUse2DFallback,
  } = useDeviceCapabilities();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!mounted || shouldUse2DFallback) {
    return (
      <div ref={containerRef} className="h-full w-full">
        <Hero2DFallback />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative h-full w-full select-none"
    >
      <WebGLErrorBoundary fallback={<Hero2DFallback />}>
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 7.2], fov: 46 }}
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
            <NeuralCoreScene
              reducedMotion={prefersReducedMotion}
              isMobile={isMobile}
            />
            <Preload all />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
