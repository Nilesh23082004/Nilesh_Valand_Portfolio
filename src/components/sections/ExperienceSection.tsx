"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { TimelineCube } from "@/components/ui/TimelineCube";
import {
  TheOneTechnologiesBadge,
  KalimeraLogoBadge,
  GujaratUniversityLogo,
  TechLogoIcon,
} from "@/components/ui/TechLogos";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Self-drawing vertical timeline spine scrubbed with scroll
      gsap.fromTo(
        ".timeline-draw-line",
        { scaleY: 0.15 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-container",
            start: "top 85%",
            end: "bottom 65%",
            scrub: 0.5,
          },
        }
      );

      // 3D cubes rotate continuously with scroll
      gsap.utils.toArray<HTMLElement>(".timeline-cube-inner").forEach((cube, idx) => {
        gsap.fromTo(
          cube,
          { rotateX: -24, rotateY: 32 + idx * 35, rotateZ: 0 },
          {
            rotateX: 190,
            rotateY: 392 + idx * 35,
            rotateZ: 60,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 90%",
              end: "bottom 20%",
              scrub: 0.75,
            },
          }
        );
      });
    }, sectionRef);

    // Refresh ScrollTrigger once dynamic siblings settle
    const timer = setTimeout(() => ScrollTrigger.refresh(), 350);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, [prefersReduced]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 sm:py-32"
    >
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="03 // EXPERIENCE & EDUCATION"
          title="Engineering Journey & Academic Foundation"
          description="Production AI voice backend engineering at The One Technologies alongside formal Information Technology degrees."
          accent="pink"
        />

        {/* Unified Vertical Timeline */}
        <div className="timeline-container relative pl-12 sm:pl-14">
          {/* Static visible track centered under 36px TimelineCube (left: 17px) */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[17px] w-[2px] bg-stone-300/80"
          />

          {/* Self-drawing gradient spine */}
          <div
            aria-hidden="true"
            style={{ transformOrigin: "top center" }}
            className="timeline-draw-line absolute top-3 bottom-3 left-[17px] w-[2px] bg-gradient-to-b from-[#0891B2] via-[#6D28D9] to-[#DB2777]"
          />

          {/* Work Experience Section Label */}
          <div className="mb-6 flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-[#0891B2] uppercase">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            Work Experience
          </div>

          {/* Experience Nodes */}
          <div className="space-y-10">
            {PORTFOLIO_DATA.experience.map((exp) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Floating 3D Scroll-Rotating Cube Node */}
                <div className="absolute top-5 -left-12 sm:-left-14">
                  <TimelineCube accent="cyan" />
                </div>

                <GlassCard className="p-6 sm:p-8" glowColor="violet">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="mb-4 flex flex-wrap items-center gap-3">
                        <TheOneTechnologiesBadge />
                        <KalimeraLogoBadge />
                      </div>
                      <h3 className="font-heading text-2xl font-bold text-[#1C1917] sm:text-3xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-base font-semibold text-[#6D28D9]">
                        {exp.company} • {exp.project}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-1.5 font-mono text-xs text-[#57534E] sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white/85 px-3 py-1 text-[#1C1917]">
                        <Calendar
                          className="h-3.5 w-3.5 text-[#0891B2]"
                          aria-hidden="true"
                        />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin
                          className="h-3.5 w-3.5 text-[#DB2777]"
                          aria-hidden="true"
                        />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#44403C] sm:text-base">
                    {exp.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1C1917]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0891B2]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-stone-200 pt-5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#6D28D9]/25 bg-[#6D28D9]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#5B21B6] transition-colors hover:border-[#0891B2]"
                      >
                        <TechLogoIcon name={tech} className="h-3.5 w-3.5" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Education Timeline Section Below */}
          <div className="mt-14 mb-6 flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-[#DB2777] uppercase">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            Education Timeline
          </div>

          <div className="space-y-6">
            {PORTFOLIO_DATA.education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Floating 3D Scroll-Rotating Cube Node */}
                <div className="absolute top-5 -left-12 sm:-left-14">
                  <TimelineCube accent={index === 0 ? "violet" : "pink"} />
                </div>

                <GlassCard
                  className="p-6 sm:p-7"
                  glowColor={index === 0 ? "violet" : "pink"}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <GujaratUniversityLogo size="md" />
                      <div>
                        <h3 className="font-heading text-xl font-bold text-[#1C1917] sm:text-2xl">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-[#0891B2]">
                          {edu.institution}
                        </p>
                        <p className="mt-1 text-xs text-[#57534E]">
                          {edu.focus}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#DB2777]/30 bg-[#DB2777]/10 px-3 py-1 font-mono text-xs font-medium text-[#BE185D]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {edu.period}
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
