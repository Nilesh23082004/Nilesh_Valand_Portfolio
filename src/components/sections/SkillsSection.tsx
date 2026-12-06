"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Workflow,
  BrainCircuit,
  Database,
  Wrench,
  Move3d,
} from "lucide-react";
import { PORTFOLIO_DATA, type SkillCategory } from "@/data/portfolio";
import type { SphereSkillItem } from "@/components/canvas/SkillSphereScene";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { TechLogoIcon } from "@/components/ui/TechLogos";
import { cn } from "@/lib/utils";

const SkillSphereCanvas = dynamic(
  () =>
    import("@/components/canvas/SkillSphereCanvas").then(
      (mod) => mod.SkillSphereCanvas
    ),
  { ssr: false }
);

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  "backend-frameworks": Workflow,
  "ai-voice": BrainCircuit,
  "databases-messaging": Database,
  tools: Wrench,
};

const ACCENT_STYLES: Record<
  SkillCategory["accent"],
  {
    chip: string;
    chipActive: string;
    iconBox: string;
    dot: string;
  }
> = {
  cyan: {
    chip: "border-[#0891B2]/25 bg-[#0891B2]/10 text-[#0E7490] hover:border-[#0891B2] hover:bg-[#0891B2]/15",
    chipActive:
      "border-[#0891B2] bg-[#0891B2] text-white shadow-[0_6px_18px_rgba(8,145,178,0.35)]",
    iconBox: "border-[#0891B2]/30 bg-[#0891B2]/10 text-[#0891B2]",
    dot: "bg-[#0891B2]",
  },
  violet: {
    chip: "border-[#6D28D9]/25 bg-[#6D28D9]/10 text-[#5B21B6] hover:border-[#6D28D9] hover:bg-[#6D28D9]/15",
    chipActive:
      "border-[#6D28D9] bg-[#6D28D9] text-white shadow-[0_6px_18px_rgba(109,40,217,0.35)]",
    iconBox: "border-[#6D28D9]/30 bg-[#6D28D9]/10 text-[#6D28D9]",
    dot: "bg-[#6D28D9]",
  },
  pink: {
    chip: "border-[#DB2777]/25 bg-[#DB2777]/10 text-[#BE185D] hover:border-[#DB2777] hover:bg-[#DB2777]/15",
    chipActive:
      "border-[#DB2777] bg-[#DB2777] text-white shadow-[0_6px_18px_rgba(219,39,119,0.35)]",
    iconBox: "border-[#DB2777]/30 bg-[#DB2777]/10 text-[#DB2777]",
    dot: "bg-[#DB2777]",
  },
};

export function SkillsSection() {
  const prefersReduced = useReducedMotion();
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(media.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const allSkills: SphereSkillItem[] = useMemo(
    () =>
      PORTFOLIO_DATA.skillCategories.flatMap((cat) =>
        cat.items.map((name) => ({
          name,
          accent: cat.accent,
          categoryId: cat.id,
        }))
      ),
    []
  );

  const marqueeRowOne = useMemo(
    () => allSkills.slice(0, Math.ceil(allSkills.length / 2)),
    [allSkills]
  );
  const marqueeRowTwo = useMemo(
    () => allSkills.slice(Math.ceil(allSkills.length / 2)),
    [allSkills]
  );

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="02 // TECH STACK"
          title="Skills & Architecture Tooling"
          description="Explore the interactive 3D tech sphere or inspect each engineering layer across Python backends, LLM orchestration, voice pipelines, and messaging queues."
          accent="cyan"
        />

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: 3D Interactive Sphere on Desktop / Animated Marquee on Mobile */}
          <div className="min-w-0 lg:col-span-5">
            {/* Desktop 3D Skill Sphere */}
            <GlassCard
              hoverable={false}
              className="hidden h-[470px] flex-col justify-between p-4 lg:flex"
            >
              <div className="flex items-center justify-between px-2 pt-1 font-mono text-[11px] text-[#57534E]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0891B2]">
                  <Move3d className="h-3.5 w-3.5" aria-hidden="true" />
                  3D SKILL SPHERE
                </span>
                <span>Drag to rotate • Zoom locked</span>
              </div>

              <div className="relative flex-1">
                {isDesktop && (
                  <SkillSphereCanvas
                    skills={allSkills}
                    activeSkill={activeSkill}
                    onHoverSkill={setActiveSkill}
                  />
                )}
              </div>

              <div className="flex items-center justify-between rounded-xl border border-stone-200 bg-[#F3EFE7]/90 px-3.5 py-2 font-mono text-xs">
                <span className="text-[#57534E]">Focused Node</span>
                <span className="font-semibold text-[#6D28D9]">
                  {activeSkill ?? "Hover any skill"}
                </span>
              </div>
            </GlassCard>

            {/* Mobile Fallback: Animated Dual-Row Skill Marquee */}
            <GlassCard
              hoverable={false}
              className="overflow-hidden p-5 lg:hidden"
            >
              <div className="mb-4 flex items-center justify-between font-mono text-[11px] text-[#57534E]">
                <span className="font-semibold text-[#0891B2]">CORE STACK STREAM</span>
                <span>{allSkills.length} technologies</span>
              </div>

              {prefersReduced ? (
                <div className="flex flex-wrap gap-2">
                  {allSkills.map((skill) => {
                    const style = ACCENT_STYLES[skill.accent];
                    return (
                      <span
                        key={skill.name}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs",
                          style.chip
                        )}
                      >
                        <span
                          className={cn("h-1.5 w-1.5 rounded-full", style.dot)}
                        />
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-3 overflow-hidden">
                  {/* Row 1 */}
                  <div className="flex w-max animate-marquee-left gap-2.5">
                    {[...marqueeRowOne, ...marqueeRowOne].map((skill, idx) => {
                      const style = ACCENT_STYLES[skill.accent];
                      return (
                        <span
                          key={`r1-${skill.name}-${idx}`}
                          className={cn(
                            "inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-xs font-medium",
                            style.chip
                          )}
                        >
                          <TechLogoIcon name={skill.name} className="h-3.5 w-3.5" />
                          {skill.name}
                        </span>
                      );
                    })}
                  </div>

                  {/* Row 2 */}
                  <div className="flex w-max animate-marquee-right gap-2.5">
                    {[...marqueeRowTwo, ...marqueeRowTwo].map((skill, idx) => {
                      const style = ACCENT_STYLES[skill.accent];
                      return (
                        <span
                          key={`r2-${skill.name}-${idx}`}
                          className={cn(
                            "inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-xs font-medium",
                            style.chip
                          )}
                        >
                          <TechLogoIcon name={skill.name} className="h-3.5 w-3.5" />
                          {skill.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </GlassCard>
          </div>

          {/* Right Column: Staggered Categorized Glass Cards */}
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {PORTFOLIO_DATA.skillCategories.map((category, index) => {
              const Icon = CATEGORY_ICONS[category.id] ?? Code2;
              const style = ACCENT_STYLES[category.accent];
              const isLastOdd =
                index === PORTFOLIO_DATA.skillCategories.length - 1 &&
                PORTFOLIO_DATA.skillCategories.length % 2 === 1;

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(isLastOdd && "sm:col-span-2")}
                >
                  <GlassCard
                    className="flex h-full flex-col justify-between p-5"
                    glowColor={category.accent}
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border",
                            style.iconBox
                          )}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-heading text-base font-semibold text-[#1C1917]">
                            {category.label}
                          </h3>
                          <p className="text-[11px] text-[#57534E]">
                            {category.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {category.items.map((skill) => {
                        const isHighlighted = activeSkill === skill;
                        return (
                          <span
                            key={skill}
                            onMouseEnter={() => setActiveSkill(skill)}
                            onMouseLeave={() => setActiveSkill(null)}
                            onClick={() =>
                              setActiveSkill((prev) =>
                                prev === skill ? null : skill
                              )
                            }
                            className={cn(
                              "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs font-medium transition-all duration-200",
                              isHighlighted ? style.chipActive : style.chip
                            )}
                          >
                            <TechLogoIcon name={skill} className="h-3.5 w-3.5 shrink-0" />
                            {skill}
                          </span>
                        );
                      })}
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
