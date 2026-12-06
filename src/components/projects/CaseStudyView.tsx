"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { GlowBadge } from "@/components/ui/GlowBadge";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { KalimeraLogoBadge, TechLogoIcon } from "@/components/ui/TechLogos";
import { cn } from "@/lib/utils";

interface CaseStudyViewProps {
  project: ProjectItem;
  showFullPageLink?: boolean;
}

export function CaseStudyView({
  project,
  showFullPageLink = false,
}: CaseStudyViewProps) {
  const isViolet = project.accent === "violet";

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-6">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {project.id === "kalimera-ai" && <KalimeraLogoBadge />}
            <GlowBadge accent={project.accent}>{project.category}</GlowBadge>
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-stone-300 bg-white/80 px-2.5 py-0.5 font-mono text-[11px] text-[#57534E]"
              >
                {tag}
              </span>
            ))}
          </div>
          <h2 className="font-heading text-3xl font-bold text-[#1C1917] sm:text-4xl">
            {project.title}
          </h2>
          <p className="mt-1 font-mono text-sm font-medium text-[#0891B2]">
            {project.subtitle}
          </p>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-2.5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white shadow-md"
            >
              Live Demo
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span
              title="Set liveUrl in src/data/portfolio.ts"
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-100/80 px-3.5 py-2 font-mono text-xs text-[#57534E]"
            >
              Live Demo (URL Pending)
            </span>
          )}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white/80 px-4 py-2 font-mono text-xs text-[#1C1917] transition-colors hover:border-[#0891B2]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          ) : (
            <span
              title="Set githubUrl in src/data/portfolio.ts"
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-100/80 px-3.5 py-2 font-mono text-xs text-[#57534E]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              Repo Private / Pending
            </span>
          )}

          {showFullPageLink && (
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#0891B2]/35 bg-[#0891B2]/10 px-3.5 py-2 font-mono text-xs font-medium text-[#0E7490] transition-colors hover:bg-[#0891B2]/20"
            >
              Full Page
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      {/* Project Showcase Image */}
      {project.media.posterImage && (
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-stone-300/80 bg-[#FAF7F2] shadow-sm">
          <Image
            src={project.media.posterImage}
            alt={`${project.title} architecture and UI showcase`}
            fill
            sizes="(max-width: 1024px) 100vw, 960px"
            className="object-cover"
          />
        </div>
      )}

      {/* Problem & Overview */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white/80 p-5">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#DB2777] uppercase">
            01 // The Problem
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
            {project.problem}
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white/80 p-5">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#0891B2] uppercase">
            02 // Solution Overview
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
            {project.description}
          </p>
        </div>
      </div>

      {/* Animated SVG Architecture Diagram */}
      <div>
        <p className="mb-3 font-mono text-xs font-semibold tracking-widest text-[#6D28D9] uppercase">
          03 // Animated Architecture Diagram
        </p>
        <ArchitectureDiagram projectId={project.id} />
      </div>

      {/* Key Features & Engineering Challenges */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white/80 p-5">
          <p className="mb-3 font-mono text-xs font-semibold tracking-widest text-[#0891B2] uppercase">
            04 // Key Capabilities
          </p>
          <ul className="space-y-2.5">
            {project.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1C1917]"
              >
                <CheckCircle2
                  className={cn(
                    "mt-0.5 h-4 w-4 shrink-0",
                    isViolet ? "text-[#6D28D9]" : "text-[#0891B2]"
                  )}
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white/80 p-5">
          <p className="mb-3 font-mono text-xs font-semibold tracking-widest text-[#DB2777] uppercase">
            05 // Engineering Challenges
          </p>
          <ul className="space-y-2.5">
            {project.challenges.map((challenge) => (
              <li
                key={challenge}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1C1917]"
              >
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#DB2777]"
                  aria-hidden="true"
                />
                <span>{challenge}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tech Stack */}
      <div>
        <p className="mb-3 font-mono text-xs font-semibold tracking-widest text-[#57534E] uppercase">
          06 // Technology Stack
        </p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium",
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
      </div>

      {/* Execution Pipeline Breakdown */}
      <div>
        <p className="mb-3 font-mono text-xs font-semibold tracking-widest text-[#57534E] uppercase">
          07 // Execution Pipeline Stages
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {project.pipeline.map((step) => (
            <div
              key={step.stage}
              className="rounded-2xl border border-stone-200 bg-white/80 p-5"
            >
              <p
                className={cn(
                  "font-mono text-xs font-semibold",
                  isViolet ? "text-[#6D28D9]" : "text-[#0891B2]"
                )}
              >
                {step.stage}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                {step.detail}
              </p>
              <p className="mt-3 font-mono text-[11px] font-medium text-[#DB2777]">
                {step.tech}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
