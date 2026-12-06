"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Briefcase,
  FolderGit2,
  GraduationCap,
  MapPin,
  User,
  AudioWaveform,
  Database,
  Cpu,
  CheckCircle2,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { GujaratUniversityLogo, TechLogoIcon } from "@/components/ui/TechLogos";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const BIO_PARAGRAPHS = [
  "I engineer backend systems for AI-powered voice and automation platforms using Python, FastAPI, and LangGraph.",
  "From stateful LLM agent workflows and Pinecone RAG pipelines to real-time ElevenLabs STT/TTS streams, my architecture pairs responsive AI orchestration with asynchronous Celery workers, Redis, and PostgreSQL.",
];

const ENGINEERING_PILLARS = [
  {
    id: "voice",
    title: "Real-Time Voice AI",
    icon: AudioWaveform,
    accent: "cyan" as const,
    summary:
      "End-to-end conversational voice pipelines supporting inbound/outbound calling, campaign scheduling, and live speech streams.",
    highlights: [
      "ElevenLabs STT & TTS audio streaming",
      "Configurable voice agent profiles",
      "Inbound/outbound call logs & billing",
    ],
    tech: ["ElevenLabs", "FastAPI", "Python"],
  },
  {
    id: "rag",
    title: "LangGraph & RAG",
    icon: Database,
    accent: "violet" as const,
    summary:
      "Stateful multi-step agent graphs with dynamic LLM routing and semantic context retrieval backed by vector indexing.",
    highlights: [
      "Dynamic LLM routing per conversation",
      "Pinecone RAG semantic knowledge search",
      "Structured multi-turn agent state",
    ],
    tech: ["LangGraph", "Pinecone", "PostgreSQL"],
  },
  {
    id: "async",
    title: "Async & Crawling",
    icon: Cpu,
    accent: "pink" as const,
    summary:
      "Background task orchestration and hybrid browser/HTML crawling engines built for automated technical analysis.",
    highlights: [
      "Celery & Celery Beat scheduled jobs",
      "Redis message brokering & caching",
      "BeautifulSoup + Selenium SEO crawlers",
    ],
    tech: ["Celery", "Redis", "Python"],
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [activePillarId, setActivePillarId] = useState<string>("voice");

  const totalProjects = PORTFOLIO_DATA.projects.length;
  const [projectCount, setProjectCount] = useState(totalProjects);

  const activePillar =
    ENGINEERING_PILLARS.find((p) => p.id === activePillarId) ??
    ENGINEERING_PILLARS[0];

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) {
      setProjectCount(totalProjects);
      return;
    }

    setProjectCount(0);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-word",
        { opacity: 0.42 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-bio-container",
            start: "top 85%",
            end: "bottom 55%",
            scrub: 0.65,
          },
        }
      );

      const statsProxy = { projects: 0 };
      gsap.to(statsProxy, {
        projects: totalProjects,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-stats-grid",
          start: "top 88%",
          once: true,
        },
        onUpdate: () => {
          setProjectCount(Math.round(statsProxy.projects));
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced, totalProjects]);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="01 // ABOUT"
          title="Engineering Systems That Reason & Speak"
          description="Designing production Python backends for conversational AI, vector retrieval, and distributed execution."
          accent="violet"
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Word-by-word Bio + Truthful Snapshot Cards + Interactive Engineering Pillars */}
          <div className="flex min-w-0 flex-col gap-7 lg:col-span-7">
            <div className="about-bio-container space-y-5">
              {BIO_PARAGRAPHS.map((paragraph, pIndex) => (
                <p
                  key={pIndex}
                  className={cn(
                    "font-heading leading-relaxed tracking-tight",
                    pIndex === 0
                      ? "text-xl font-semibold text-[#1C1917] sm:text-2xl"
                      : "text-base font-normal text-[#44403C] sm:text-lg"
                  )}
                >
                  {paragraph.split(" ").map((word, wIndex) => (
                    <span
                      key={`${pIndex}-${wIndex}`}
                      className="about-word inline-block"
                    >
                      {word}&nbsp;
                    </span>
                  ))}
                </p>
              ))}
            </div>

            {/* Clean Truthful Snapshot Cards */}
            <div className="about-stats-grid grid grid-cols-1 gap-4 sm:grid-cols-3">
              <GlassCard className="p-4 sm:p-5" glowColor="cyan">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#0891B2]">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>CURRENT ROLE</span>
                </div>
                <p className="mt-2.5 font-heading text-base font-bold text-[#1C1917]">
                  Jan 2026 – Present
                </p>
                <p className="mt-1 text-xs text-[#57534E]">
                  Software Engineer
                </p>
              </GlassCard>

              <GlassCard className="p-4 sm:p-5" glowColor="violet">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#6D28D9]">
                  <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>PLATFORMS</span>
                </div>
                <p className="mt-2.5 font-heading text-2xl font-bold text-[#1C1917]">
                  {projectCount} Flagship
                </p>
                <p className="mt-1 text-xs text-[#57534E]">
                  Kalimera.ai &amp; SEO Audit
                </p>
              </GlassCard>

              <GlassCard className="p-4 sm:p-5" glowColor="pink">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#DB2777]">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>EDUCATION</span>
                  </div>
                  <GujaratUniversityLogo size="sm" />
                </div>
                <p className="mt-2 font-heading text-base font-bold text-[#1C1917]">
                  MSc IT (2024–2026)
                </p>
                <p className="mt-1 text-xs text-[#57534E]">
                  Gujarat University
                </p>
              </GlassCard>
            </div>

            {/* Interactive Core Engineering Pillars */}
            <GlassCard hoverable={false} className="p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[#6D28D9] uppercase">
                  Core Engineering Pillars
                </span>
                <div
                  role="tablist"
                  aria-label="Inspect engineering pillars"
                  className="flex flex-wrap gap-1.5"
                >
                  {ENGINEERING_PILLARS.map((pillar) => {
                    const isSelected = pillar.id === activePillar.id;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActivePillarId(pillar.id)}
                        className={cn(
                          "cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-all",
                          isSelected
                            ? "border-[#6D28D9] bg-[#6D28D9] text-white shadow-xs"
                            : "border-stone-300 bg-white/80 text-[#57534E] hover:border-[#0891B2] hover:text-[#1C1917]"
                        )}
                      >
                        {pillar.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-stone-200/90 bg-white/80 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#0891B2]/25 bg-[#0891B2]/10 text-[#0891B2]">
                      <activePillar.icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-base font-bold text-[#1C1917]">
                      {activePillar.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {activePillar.tech.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1 rounded-md border border-stone-200 bg-[#FAF7F2] px-2 py-0.5 font-mono text-[10px] font-medium text-[#44403C]"
                      >
                        <TechLogoIcon name={item} className="h-3 w-3" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                  {activePillar.summary}
                </p>

                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {activePillar.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-1.5 text-xs text-[#1C1917]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0891B2]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          </div>

          {/* Right Column: 3D Tilt Photo Card with Clean Light Studio Portrait */}
          <div className="about-card-reveal min-w-0 lg:col-span-5">
            <TiltCard maxTilt={10} className="mx-auto max-w-md lg:max-w-none">
              <div className="relative overflow-hidden rounded-3xl p-[2px] shadow-[0_20px_50px_rgba(28,25,23,0.12)]">
                {/* Animated Rotating Gradient Border */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute -inset-[100%] bg-[conic-gradient(from_0deg,#6D28D9,#0891B2,#DB2777,#6D28D9)] opacity-80",
                    !prefersReduced && "animate-gradient-spin"
                  )}
                />

                {/* Inner Card Surface */}
                <div className="relative flex flex-col justify-between overflow-hidden rounded-[22px] bg-[#FAF7F2] p-5 sm:p-6">
                  {/* Portrait Frame */}
                  <div className="relative flex aspect-[3/3.85] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-stone-200 bg-[#FAF7F2]">
                    {PORTFOLIO_DATA.profile.avatarImage ? (
                      <Image
                        src={PORTFOLIO_DATA.profile.avatarImage}
                        alt={`${PORTFOLIO_DATA.profile.name} — ${PORTFOLIO_DATA.profile.shortRole}`}
                        fill
                        sizes="(max-width: 1024px) 90vw, 420px"
                        className="object-cover object-top"
                        priority
                      />
                    ) : (
                      <>
                        <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#0891B2]/40 bg-white/90 shadow-md sm:h-32 sm:w-32">
                          <span className="font-heading text-3xl font-bold tracking-wider text-gradient-primary sm:text-4xl">
                            {PORTFOLIO_DATA.profile.initials}
                          </span>
                        </div>
                        <div className="relative mt-5 flex items-center gap-2 rounded-full border border-stone-300 bg-white/90 px-3.5 py-1.5 font-mono text-[11px] text-[#57534E]">
                          <User className="h-3.5 w-3.5 text-[#0891B2]" aria-hidden="true" />
                          <span>Portrait</span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Card Footer Metadata */}
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#1C1917]">
                        {PORTFOLIO_DATA.profile.name}
                      </h3>
                      <p className="font-mono text-xs font-medium text-[#0891B2]">
                        {PORTFOLIO_DATA.profile.shortRole}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white/90 px-3 py-1.5 font-mono text-[11px] text-[#44403C]">
                      <MapPin className="h-3.5 w-3.5 text-[#DB2777]" aria-hidden="true" />
                      Ahmedabad
                    </span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
