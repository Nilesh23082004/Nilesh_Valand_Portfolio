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
import { SkillSphereScene, type SphereSkillItem } from "./SkillSphereScene";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { cn } from "@/lib/utils";

class SphereErrorBoundary extends Component<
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

interface SkillSphereCanvasProps {
  skills: SphereSkillItem[];
  activeSkill: string | null;
  onHoverSkill: (skill: string | null) => void;
}

export function SkillSphereCanvas({
  skills,
  activeSkill,
  onHoverSkill,
}: SkillSphereCanvasProps) {
  const { mounted, prefersReducedMotion, shouldUse2DFallback } =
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

  const fallback2D = (
    <div className="flex h-full w-full flex-wrap content-center justify-center gap-2 rounded-2xl border border-stone-300/70 bg-[#F3EFE7]/85 p-5">
      {skills.map((skill) => {
        const isActive = activeSkill === skill.name;
        return (
          <button
            key={skill.name}
            type="button"
            onMouseEnter={() => onHoverSkill(skill.name)}
            onMouseLeave={() => onHoverSkill(null)}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-all",
              isActive
                ? "border-[#0891B2] bg-[#0891B2] text-white shadow-md"
                : "border-stone-300 bg-white/90 text-[#1C1917] hover:border-[#6D28D9]"
            )}
          >
            {skill.name}
          </button>
        );
      })}
    </div>
  );

  if (!mounted || shouldUse2DFallback) {
    return (
      <div ref={containerRef} className="h-full w-full">
        {fallback2D}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D skills sphere — drag to rotate or hover a skill"
    >
      <SphereErrorBoundary fallback={fallback2D}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6.9], fov: 48 }}
          frameloop={prefersReducedMotion || !inView ? "demand" : "always"}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <AdaptiveDpr pixelated />
          <AdaptiveEvents />
          <Suspense fallback={null}>
            <SkillSphereScene
              skills={skills}
              reducedMotion={prefersReducedMotion}
              activeSkill={activeSkill}
              onHoverSkill={onHoverSkill}
            />
            <Preload all />
          </Suspense>
        </Canvas>
      </SphereErrorBoundary>
    </div>
  );
}
