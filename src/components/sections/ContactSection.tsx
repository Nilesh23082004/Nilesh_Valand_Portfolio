"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
  Send,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { cn } from "@/lib/utils";

interface ToastState {
  type: "success" | "error";
  message: string;
}

export function ContactSection() {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [planeLaunched, setPlaneLaunched] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const showToast = (nextToast: ToastState) => {
    setToast(nextToast);
    setTimeout(() => {
      setToast((current) =>
        current?.message === nextToast.message ? null : current
      );
    }, 5200);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_DATA.profile.email}`;
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    setPlaneLaunched(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        showToast({
          type: "error",
          message:
            data.error ?? "Unable to send message right now. Please try email.",
        });
        setPlaneLaunched(false);
        return;
      }

      showToast({
        type: "success",
        message:
          data.message ?? "Message delivered! Nilesh will reply shortly.",
      });
      reset();
      setTimeout(() => setPlaneLaunched(false), 700);
    } catch {
      showToast({
        type: "error",
        message: "Network error while sending message. Please try direct email.",
      });
      setPlaneLaunched(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="06 // CONTACT"
          title="Let's Build Intelligent Systems"
          description="Reach out for Python backend engineering, AI voice agents, LangGraph workflows, or RAG architecture."
          accent="pink"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Contact Cards */}
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            {/* Email Card */}
            <GlassCard className="p-5 sm:p-6" glowColor="cyan">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0891B2]/30 bg-[#0891B2]/10 text-[#0891B2]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] tracking-widest text-[#57534E] uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                      className="mt-0.5 block truncate font-mono text-xs font-medium text-[#1C1917] transition-colors hover:text-[#0891B2] sm:text-sm"
                    >
                      {PORTFOLIO_DATA.profile.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-stone-300 bg-white/85 px-3 py-1.5 font-mono text-xs font-medium text-[#0891B2] transition-colors hover:border-[#0891B2] hover:bg-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </GlassCard>

            {/* LinkedIn Card */}
            <a
              href={PORTFOLIO_DATA.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <GlassCard className="p-5 sm:p-6" glowColor="violet">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#6D28D9]/30 bg-[#6D28D9]/10 text-[#6D28D9]">
                      <LinkedInIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] tracking-widest text-[#57534E] uppercase">
                        LinkedIn
                      </p>
                      <p className="mt-0.5 truncate font-mono text-xs font-medium text-[#1C1917] sm:text-sm">
                        {PORTFOLIO_DATA.profile.linkedinDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#6D28D9]"
                    aria-hidden="true"
                  />
                </div>
              </GlassCard>
            </a>

            {/* Location Card */}
            <GlassCard className="p-5 sm:p-6" glowColor="pink">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DB2777]/30 bg-[#DB2777]/10 text-[#DB2777]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-widest text-[#57534E] uppercase">
                      Location
                    </p>
                    <p className="mt-0.5 font-heading text-base font-semibold text-[#1C1917]">
                      {PORTFOLIO_DATA.profile.location}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#57534E]">
                      23.0225° N, 72.5714° E
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0891B2]/30 bg-[#0891B2]/10 px-2.5 py-1 font-mono text-[10px] font-medium text-[#0E7490]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0891B2]" />
                  IST (UTC+5:30)
                </span>
              </div>
            </GlassCard>
          </div>

          {/* Right Column: Glass Contact Form */}
          <div className="min-w-0 lg:col-span-7">
            <GlassCard
              hoverable={false}
              className="p-6 sm:p-8"
            >
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-xs font-medium text-[#1C1917]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Nilesh Valand"
                      {...register("name")}
                      aria-invalid={Boolean(errors.name)}
                      className={cn(
                        "w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-[#1C1917] placeholder-[#78716C] transition-colors focus:border-[#0891B2] focus:outline-none",
                        errors.name ? "border-[#DB2777]" : "border-stone-300"
                      )}
                    />
                    {errors.name && (
                      <p className="mt-1.5 font-mono text-xs text-[#DB2777]">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-xs font-medium text-[#1C1917]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      {...register("email")}
                      aria-invalid={Boolean(errors.email)}
                      className={cn(
                        "w-full rounded-xl border bg-white/90 px-4 py-3 text-sm text-[#1C1917] placeholder-[#78716C] transition-colors focus:border-[#0891B2] focus:outline-none",
                        errors.email ? "border-[#DB2777]" : "border-stone-300"
                      )}
                    />
                    {errors.email && (
                      <p className="mt-1.5 font-mono text-xs text-[#DB2777]">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-xs font-medium text-[#1C1917]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell me about the AI backend, voice workflow, or automation system you're building..."
                    {...register("message")}
                    aria-invalid={Boolean(errors.message)}
                    className={cn(
                      "w-full resize-none rounded-xl border bg-white/90 px-4 py-3 text-sm text-[#1C1917] placeholder-[#78716C] transition-colors focus:border-[#0891B2] focus:outline-none",
                      errors.message ? "border-[#DB2777]" : "border-stone-300"
                    )}
                  />
                  {errors.message && (
                    <p className="mt-1.5 font-mono text-xs text-[#DB2777]">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Animated Paper-Plane Submit Button */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="font-mono text-[11px] text-[#57534E]">
                    Direct delivery to{" "}
                    <span className="font-medium text-[#0891B2]">
                      {PORTFOLIO_DATA.profile.email}
                    </span>
                  </p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-[#6D28D9] via-[#5B21B6] to-[#0891B2] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_26px_rgba(109,40,217,0.28)] transition-all hover:shadow-[0_14px_32px_rgba(8,145,178,0.32)] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                    <motion.span
                      animate={
                        !prefersReduced && planeLaunched
                          ? { x: [0, 26, -18, 0], y: [0, -26, 18, 0], opacity: [1, 0, 0, 1] }
                          : undefined
                      }
                      transition={{ duration: 0.65, ease: "easeInOut" }}
                      className="inline-flex transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                  </button>
                </div>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>

      {/* Success / Error Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className={cn(
              "glass-panel fixed right-4 bottom-4 left-4 z-[90] flex max-w-md items-start gap-3 rounded-2xl border p-4 shadow-xl sm:right-5 sm:bottom-5 sm:left-auto",
              toast.type === "success"
                ? "border-[#0891B2]/50 bg-white/95"
                : "border-[#DB2777]/50 bg-white/95"
            )}
          >
            {toast.type === "success" ? (
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#0891B2]"
                aria-hidden="true"
              />
            ) : (
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-[#DB2777]"
                aria-hidden="true"
              />
            )}
            <p className="text-xs leading-relaxed text-[#1C1917] sm:text-sm">
              {toast.message}
            </p>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="shrink-0 cursor-pointer text-[#57534E] hover:text-[#1C1917]"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
