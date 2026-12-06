"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  ChevronDown,
  Code2,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GlowBadge } from "@/components/ui/GlowBadge";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TechOrbitSystem } from "@/components/ui/TechOrbitSystem";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";

const BACKGROUND_CODE_TOKENS = [
  { text: "async def handle_call():", top: "14%", left: "5%" },
  { text: "StateGraph(AgentState)", top: "18%", right: "6%" },
  { text: "@app.post('/v1/voice')", top: "78%", left: "4%" },
  { text: "SELECT * FROM call_logs;", top: "82%", right: "7%" },
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const hasGithubUrl = Boolean(PORTFOLIO_DATA.profile.githubUrl);

  const typeSequence = PORTFOLIO_DATA.profile.heroRoles.flatMap((role) => [
    role,
    2200,
  ]);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24 pb-12 sm:pt-28 lg:pb-20"
    >
      {/* Creative light architectural syntax & orbital backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        {BACKGROUND_CODE_TOKENS.map((item) => (
          <span
            key={item.text}
            style={{ top: item.top, left: item.left, right: item.right }}
            className="absolute hidden rounded-lg border border-stone-300/45 bg-white/55 px-2.5 py-1 font-mono text-[11px] text-[#57534E]/65 backdrop-blur-sm lg:block"
          >
            {item.text}
          </span>
        ))}
      </div>

      {/* Foreground Split Engineering Hero */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Intro, Roles, CTAs, Socials */}
        <div className="min-w-0 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <GlowBadge accent="cyan">
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              Software Engineer
            </GlowBadge>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white/85 px-3 py-1 font-mono text-xs text-[#44403C] shadow-sm">
              <MapPin
                className="h-3.5 w-3.5 text-[#DB2777]"
                aria-hidden="true"
              />
              {PORTFOLIO_DATA.profile.location}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-heading text-4xl leading-[1.08] font-bold tracking-tight text-[#1C1917] sm:text-5xl lg:text-[3.75rem]"
          >
            Hi, I&apos;m{" "}
            <span className="text-gradient-primary">
              {PORTFOLIO_DATA.profile.name}
            </span>
          </motion.h1>

          {/* Typewriter cycling roles */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 flex min-h-[2.5rem] items-center font-mono text-lg font-semibold text-[#0891B2] sm:text-2xl"
          >
            <span className="mr-2 text-[#6D28D9]" aria-hidden="true">
              &gt;
            </span>
            {prefersReduced ? (
              <span>{PORTFOLIO_DATA.profile.heroRoles[0]}</span>
            ) : (
              <TypeAnimation
                sequence={typeSequence}
                wrapper="span"
                speed={52}
                deletionSpeed={68}
                repeat={Infinity}
                cursor={true}
              />
            )}
          </motion.div>

          {/* Short summary tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#44403C] sm:text-lg"
          >
            {PORTFOLIO_DATA.profile.summary}
          </motion.p>

          {/* Two CTA Buttons with magnetic hover effect */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.26,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#projects" variant="primary">
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              href={PORTFOLIO_DATA.profile.resumeUrl}
              download="Nilesh_Valand_Resume.pdf"
              variant="secondary"
            >
              <Download
                className="h-4 w-4 text-[#0891B2]"
                aria-hidden="true"
              />
              Download Resume
            </MagneticButton>
          </motion.div>

          {/* Social Icons: GitHub, LinkedIn, Email */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.34,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-9 flex items-center gap-3"
          >
            <a
              href={hasGithubUrl ? PORTFOLIO_DATA.profile.githubUrl : "#projects"}
              target={hasGithubUrl ? "_blank" : undefined}
              rel={hasGithubUrl ? "noopener noreferrer" : undefined}
              aria-label={
                hasGithubUrl
                  ? "Nilesh Valand on GitHub"
                  : "GitHub profile (configure URL in portfolio.ts) — view projects"
              }
              title={
                hasGithubUrl
                  ? "GitHub"
                  : "Add GitHub URL in src/data/portfolio.ts"
              }
              className="glass-panel flex h-11 w-11 items-center justify-center rounded-xl border border-stone-300 text-[#1C1917] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0891B2] hover:text-[#0891B2]"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>

            <a
              href={PORTFOLIO_DATA.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nilesh Valand on LinkedIn"
              title="LinkedIn"
              className="glass-panel flex h-11 w-11 items-center justify-center rounded-xl border border-stone-300 text-[#1C1917] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6D28D9] hover:text-[#6D28D9]"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>

            <a
              href={`mailto:${PORTFOLIO_DATA.profile.email}`}
              aria-label={`Email ${PORTFOLIO_DATA.profile.email}`}
              title={PORTFOLIO_DATA.profile.email}
              className="glass-panel flex h-11 w-11 items-center justify-center rounded-xl border border-stone-300 text-[#1C1917] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#DB2777] hover:text-[#DB2777]"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Planetary Tech Orbit System */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-w-0 items-center justify-center lg:col-span-6"
        >
          <TechOrbitSystem />
        </motion.div>
      </div>

      {/* Animated scroll down indicator (inline below on mobile/tablet, pinned on desktop) */}
      <motion.a
        href="#about"
        aria-label="Scroll down to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="relative z-10 mx-auto mt-10 flex flex-col items-center gap-2 font-mono text-[11px] tracking-widest text-[#57534E] uppercase transition-colors hover:text-[#0891B2] lg:absolute lg:bottom-6 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2"
      >
        <span>Scroll Down</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-stone-400 p-1">
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, 10, 0] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-1.5 w-1.5 rounded-full bg-[#0891B2]"
          />
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-[#0891B2]" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
