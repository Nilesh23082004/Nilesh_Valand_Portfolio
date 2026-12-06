"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Mail, MapPin, Rocket } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";

export function Footer() {
  const prefersReduced = useReducedMotion();
  const [launching, setLaunching] = useState(false);

  const handleBackToTop = () => {
    setLaunching(true);
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
    setTimeout(() => setLaunching(false), 800);
  };

  return (
    <footer className="relative border-t border-stone-300/70 bg-[#F3EFE7]/85 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="font-heading text-base font-semibold text-[#1C1917]">
            {PORTFOLIO_DATA.profile.name}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-[#57534E]">
            <MapPin className="h-3.5 w-3.5 text-[#0891B2]" aria-hidden="true" />
            {PORTFOLIO_DATA.profile.location} •{" "}
            {PORTFOLIO_DATA.profile.shortRole}
          </p>
          <p className="mt-2 font-mono text-[11px] text-[#57534E]">
            Built with Next.js, Three.js
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-[#44403C]">
          <a
            href={PORTFOLIO_DATA.profile.resumeUrl}
            download="Nilesh_Valand_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 transition-colors hover:text-[#0891B2]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <a
            href={`mailto:${PORTFOLIO_DATA.profile.email}`}
            className="inline-flex items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:text-[#0891B2]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{PORTFOLIO_DATA.profile.email}</span>
          </a>

          <a
            href={PORTFOLIO_DATA.profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:text-[#DB2777]"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>

          {/* Back-to-top animated Rocket button */}
          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="group inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#6D28D9]/30 bg-white/80 px-3.5 py-2 font-mono text-xs font-medium text-[#1C1917] shadow-sm transition-all hover:border-[#0891B2] hover:bg-white hover:text-[#0891B2]"
          >
            <motion.span
              animate={
                !prefersReduced && launching
                  ? { y: [0, -14, 0], scale: [1, 1.2, 1] }
                  : undefined
              }
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="inline-flex text-[#0891B2] transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              <Rocket className="h-4 w-4 -rotate-45" aria-hidden="true" />
            </motion.span>
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
