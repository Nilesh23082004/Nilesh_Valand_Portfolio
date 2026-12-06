"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { Menu, X, Mail, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { cn } from "@/lib/utils";

const SECTION_IDS = [
  "hero",
  "about",
  "skills",
  "experience",
  "projects",
  "architecture",
  "contact",
];

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY.current;
    setScrolled(latest > 24);

    if (mobileOpen || latest < 90) {
      setHidden(false);
    } else if (latest > previous && latest - previous > 5) {
      setHidden(true);
    } else if (latest < previous && previous - latest > 5) {
      setHidden(false);
    }

    lastScrollY.current = latest;
  });

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        });

        let bestId = activeSection;
        let bestRatio = 0;
        ratios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestRatio > 0) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleBottomScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveSection("contact");
      }
    };

    window.addEventListener("scroll", handleBottomScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleBottomScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: 0, opacity: 1 }}
        animate={{
          y: hidden ? "-105%" : "0%",
          opacity: hidden ? 0 : 1,
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 right-0 left-0 z-50 border-b transition-all duration-300",
          scrolled
            ? "border-stone-200/90 bg-[#FAF7F2]/90 shadow-[0_8px_28px_rgba(28,25,23,0.06)] backdrop-blur-xl"
            : "border-stone-200/50 bg-[#FAF7F2]/75 backdrop-blur-md"
        )}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
        >
          {/* Brand Logo with Portrait Avatar */}
          <a
            href="#hero"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-2.5 text-[#1C1917] focus-visible:rounded-lg"
          >
            <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-[#6D28D9] via-[#0891B2] to-[#DB2777] p-[2px] shadow-sm transition-transform duration-300 group-hover:scale-105">
              <span className="relative block h-full w-full overflow-hidden rounded-full bg-[#FAF7F2]">
                <Image
                  src="/images/nilesh-avatar.png"
                  alt={PORTFOLIO_DATA.profile.name}
                  width={44}
                  height={44}
                  unoptimized
                  priority
                  className="h-full w-full object-cover object-center"
                />
              </span>
            </span>
            <div className="leading-tight">
              <span className="font-heading text-base font-bold tracking-tight">
                Nilesh<span className="text-[#0891B2]">.</span>dev
              </span>
              <span className="hidden font-mono text-[10px] text-[#57534E] sm:block">
                Python &amp; AI Backend
              </span>
            </div>
          </a>

          {/* Desktop Center Links */}
          <div className="hidden items-center gap-1 rounded-full border border-stone-200/80 bg-white/75 px-2 py-1 shadow-xs md:flex">
            {PORTFOLIO_DATA.navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors lg:text-sm",
                    isActive
                      ? "text-white"
                      : "text-[#57534E] hover:text-[#1C1917]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#0891B2] shadow-sm"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PORTFOLIO_DATA.profile.email}`}
              className="hidden items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2 font-mono text-xs font-semibold text-[#1C1917] shadow-xs transition-all hover:border-[#6D28D9] hover:text-[#6D28D9] md:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-[#0891B2]" aria-hidden="true" />
              Hire / Contact
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-fullscreen-menu"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="relative z-[60] flex h-10 w-10 items-center justify-center rounded-xl border border-stone-300 bg-white text-[#1C1917] transition-colors hover:border-[#0891B2] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-fullscreen-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0, clipPath: "circle(0% at 92% 5%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 92% 5%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 92% 5%)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#FAF7F2]/98 px-6 pt-24 pb-10 backdrop-blur-2xl md:hidden"
          >
            <div className="relative z-10 flex flex-col gap-2">
              <p className="mb-2 font-mono text-[11px] tracking-widest text-[#57534E] uppercase">
                Navigation
              </p>
              {PORTFOLIO_DATA.navLinks.map((link, index) => {
                const sectionId = link.href.replace("#", "");
                const isActive = activeSection === sectionId;

                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.06 + index * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={cn(
                      "flex items-center justify-between rounded-2xl border px-5 py-4 font-heading text-2xl font-semibold transition-all",
                      isActive
                        ? "border-[#6D28D9]/35 bg-gradient-to-r from-[#6D28D9]/12 to-[#0891B2]/10 text-[#1C1917]"
                        : "border-stone-200 bg-white/80 text-[#44403C] hover:border-stone-300"
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#0891B2]">
                        0{index + 1}
                      </span>
                      {link.label}
                    </span>
                    <ArrowUpRight
                      className={cn(
                        "h-5 w-5",
                        isActive ? "text-[#0891B2]" : "text-[#78716C]"
                      )}
                      aria-hidden="true"
                    />
                  </motion.a>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.35, delay: 0.28 }}
              className="relative z-10 flex flex-col gap-3 border-t border-stone-200 pt-6"
            >
              <a
                href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#0891B2] px-5 py-3.5 text-sm font-semibold text-white shadow-md"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {PORTFOLIO_DATA.profile.email}
              </a>

              <a
                href={PORTFOLIO_DATA.profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-[#1C1917]"
              >
                <LinkedInIcon className="h-4 w-4 text-[#DB2777]" />
                LinkedIn Profile
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
