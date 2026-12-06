"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  PhoneCall,
  SearchCheck,
  CheckCircle2,
  ExternalLink,
  BookOpen,
  Play,
  ArrowRight,
} from "lucide-react";
import {
  PORTFOLIO_DATA,
  type ProjectCategoryTag,
  type ProjectItem,
} from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowBadge } from "@/components/ui/GlowBadge";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { KalimeraLogoBadge, TechLogoIcon } from "@/components/ui/TechLogos";
import { CaseStudyModal } from "@/components/projects/CaseStudyModal";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const FILTER_TABS: ("All" | ProjectCategoryTag)[] = [
  "All",
  "AI",
  "Voice",
  "Automation",
];

function ProjectPreviewSlot({
  project,
  isHovered,
}: {
  project: ProjectItem;
  isHovered: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();
  const isViolet = project.accent === "violet";

  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReduced) return;

    if (isHovered) {
      video.play().catch(() => {
        // Autoplay may be blocked by browser policy
      });
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [isHovered, prefersReduced]);

  if (project.media.previewVideo) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#131C31]">
        <video
          ref={videoRef}
          src={project.media.previewVideo}
          poster={project.media.posterImage || undefined}
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0F172A]/85 px-2.5 py-1 font-mono text-[10px] text-[#E5E7EB] backdrop-blur-md">
          <Play className="h-3 w-3 text-[#22D3EE]" aria-hidden="true" />
          {isHovered ? "Playing Preview" : "Hover to Play"}
        </span>
      </div>
    );
  }

  if (project.media.posterImage) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-stone-300/75 bg-[#FAF7F2] shadow-sm">
        <Image
          src={project.media.posterImage}
          alt={`${project.title} visual architecture showcase`}
          fill
          sizes="(max-width: 1024px) 100vw, 780px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  // Polished interactive system preview stage (no video required)
  return (
    <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-2xl border border-stone-300/75 bg-gradient-to-br from-[#FBF9F5] via-[#F3EFE7] to-[#EAE4D9] p-4 sm:p-5">
      {/* Top status bar */}
      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-medium",
            isViolet
              ? "border-[#6D28D9]/30 bg-[#6D28D9]/10 text-[#5B21B6]"
              : "border-[#0891B2]/30 bg-[#0891B2]/10 text-[#0E7490]"
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full transition-transform duration-300",
              isViolet ? "bg-[#6D28D9]" : "bg-[#0891B2]",
              isHovered && "scale-125"
            )}
          />
          {project.id === "kalimera-ai"
            ? isHovered
              ? "VOICE SESSION // STREAMING"
              : "REAL-TIME VOICE ENGINE"
            : isHovered
              ? "CRAWLER // AUDITING DOM"
              : "TECHNICAL SEO ENGINE"}
        </span>
        <span className="text-[#57534E]">
          {project.id === "kalimera-ai"
            ? "STT → LangGraph → TTS"
            : "BS4 + Selenium → PDF"}
        </span>
      </div>

      {/* Interactive animated preview motif */}
      <div className="my-auto flex flex-col items-center justify-center py-2">
        {project.id === "kalimera-ai" ? (
          <div className="flex h-14 items-center gap-2" aria-hidden="true">
            {[0.45, 0.85, 0.6, 1, 0.75, 0.95, 0.5, 0.8, 0.65, 0.4].map(
              (heightRatio, i) => (
                <span
                  key={i}
                  style={{
                    height: `${isHovered ? heightRatio * 48 : heightRatio * 26}px`,
                    transitionDelay: `${i * 25}ms`,
                  }}
                  className={cn(
                    "w-2 rounded-full transition-all duration-300",
                    i % 2 === 0 ? "bg-[#6D28D9]" : "bg-[#0891B2]",
                    isHovered && "shadow-[0_4px_12px_rgba(8,145,178,0.4)]"
                  )}
                />
              )
            )}
          </div>
        ) : (
          <div className="w-full max-w-sm space-y-2.5" aria-hidden="true">
            {[
              { label: "Meta, Canonicals & OpenGraph", w: "92%" },
              { label: "Broken Links, Redirects & ALT", w: "84%" },
              { label: "AI Content & Search Console", w: "96%" },
            ].map((bar, idx) => (
              <div key={bar.label} className="space-y-1">
                <div className="flex justify-between font-mono text-[10px] text-[#57534E]">
                  <span>{bar.label}</span>
                  <span className="font-semibold text-[#0891B2]">
                    {isHovered ? "Verified" : "Queued"}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-300/70">
                  <div
                    style={{
                      width: isHovered ? bar.w : "42%",
                      transitionDelay: `${idx * 60}ms`,
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-[#6D28D9] to-[#0891B2] transition-all duration-500"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pipeline footer summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-300/70 pt-2.5 font-mono text-[10px] text-[#57534E]">
        <span>
          {project.id === "kalimera-ai"
            ? "Pinecone RAG • Dynamic LLM Routing"
            : "Sitemap • robots.txt • Duplicate Check"}
        </span>
        <span className="font-medium text-[#DB2777]">
          {project.id === "kalimera-ai"
            ? "Celery • Redis • Billing"
            : "Scoring Engine • PDF Export"}
        </span>
      </div>
    </div>
  );
}

function ProjectGalleryCard({
  project,
  onOpenCaseStudy,
}: {
  project: ProjectItem;
  onOpenCaseStudy: (project: ProjectItem) => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const isViolet = project.accent === "violet";
  const Icon = project.id === "kalimera-ai" ? PhoneCall : SearchCheck;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="project-card group w-full min-w-0 shrink-0 lg:w-[700px] xl:w-[760px]"
    >
      <GlassCard
        className="flex h-full flex-col justify-between p-6 sm:p-8"
        glowColor={project.accent}
      >
        <div>
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div
                className={cn(
                  "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border",
                  isViolet
                    ? "border-[#6D28D9]/30 bg-[#6D28D9]/10 text-[#6D28D9]"
                    : "border-[#0891B2]/30 bg-[#0891B2]/10 text-[#0891B2]"
                )}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <GlowBadge accent={project.accent} className="mb-1.5">
                  {project.category}
                </GlowBadge>
                <h3 className="font-heading text-2xl font-bold text-[#1C1917] sm:text-3xl">
                  {project.title}
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {project.id === "kalimera-ai" && (
                <KalimeraLogoBadge className="mr-1" />
              )}
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-stone-300 bg-white/85 px-2.5 py-0.5 font-mono text-[10px] text-[#57534E]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-2 font-mono text-xs font-medium text-[#0891B2]">
            {project.subtitle}
          </p>

          {/* Video / Screenshot Preview Slot */}
          <div className="mt-5">
            <ProjectPreviewSlot project={project} isHovered={isHovered} />
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#44403C] sm:text-base">
            {project.description}
          </p>

          {/* Key Features List */}
          <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {project.features.slice(0, 4).map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#1C1917] sm:text-sm"
              >
                <CheckCircle2
                  className={cn(
                    "mt-0.5 h-3.5 w-3.5 shrink-0",
                    isViolet ? "text-[#6D28D9]" : "text-[#0891B2]"
                  )}
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Tech Chips + Action Links */}
        <div className="mt-6 space-y-4 border-t border-stone-200 pt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium",
                  isViolet
                    ? "border-[#6D28D9]/25 bg-[#6D28D9]/10 text-[#5B21B6]"
                    : "border-[#0891B2]/25 bg-[#0891B2]/10 text-[#0E7490]"
                )}
              >
                <TechLogoIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenCaseStudy(project)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#0891B2] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(109,40,217,0.25)] transition-all hover:brightness-110"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Case Study
              </button>

              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white/85 px-3.5 py-2.5 font-mono text-xs text-[#1C1917] transition-colors hover:border-[#0891B2] hover:text-[#0891B2]"
              >
                Full Page
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#0891B2]/35 bg-[#0891B2]/10 px-3 py-2 font-mono text-xs text-[#0E7490] hover:bg-[#0891B2]/20"
                >
                  Live Demo
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : (
                <span
                  title="Configure liveUrl in src/data/portfolio.ts"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-100/80 px-3 py-2 font-mono text-[11px] text-[#57534E]"
                >
                  Live Demo
                </span>
              )}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white/85 px-3 py-2 font-mono text-xs text-[#1C1917] hover:border-[#6D28D9]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
              ) : (
                <span
                  title="Configure githubUrl in src/data/portfolio.ts"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-100/80 px-3 py-2 font-mono text-[11px] text-[#57534E]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  GitHub
                </span>
              )}
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategoryTag>(
    "All"
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PORTFOLIO_DATA.projects;
    return PORTFOLIO_DATA.projects.filter((project) =>
      project.tags.includes(activeFilter)
    );
  }, [activeFilter]);

  useEffect(() => {
    if (prefersReduced || !pinWrapperRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const container = pinWrapperRef.current;
      const track = trackRef.current;
      if (!container || !track) return;

      const getScrollDistance = () =>
        Math.max(0, track.scrollWidth - container.clientWidth);

      if (getScrollDistance() <= 24) return;

      gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 0.75,
          start: "top 11%",
          end: () => `+=${getScrollDistance() + 180}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, [activeFilter, filteredProjects.length, prefersReduced]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-x-clip py-24 sm:py-32"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="04 // PROJECTS"
            title="Featured Backend Systems"
            description="Scroll horizontally through production AI voice and crawling platforms, or open any card for an animated SVG architecture case study."
            accent="violet"
          />

          {/* Project Filter Tabs: All / AI / Voice / Automation */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="-mt-6 mb-10 flex flex-wrap gap-2 md:mt-0 md:mb-16"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab)}
                  className={cn(
                    "relative cursor-pointer rounded-xl border px-4 py-2 font-mono text-xs font-medium transition-colors",
                    isActive
                      ? "border-[#6D28D9]/45 text-[#1C1917]"
                      : "border-stone-300 bg-white/75 text-[#57534E] hover:border-stone-400 hover:text-[#1C1917]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-[#6D28D9]/15 to-[#0891B2]/15"
                    />
                  )}
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Horizontal Scroll-Pinned Gallery Container */}
      <div
        ref={pinWrapperRef}
        className="relative mx-auto max-w-6xl overflow-hidden px-4 sm:px-6"
      >
        <div
          ref={trackRef}
          className="flex flex-col gap-8 lg:w-max lg:flex-row lg:items-stretch lg:pr-12"
        >
          {filteredProjects.map((project) => (
            <ProjectGalleryCard
              key={project.id}
              project={project}
              onOpenCaseStudy={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
