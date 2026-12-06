"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { CaseStudyView } from "@/components/projects/CaseStudyView";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} Case Study`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-900/45 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-[#FAF7F2]/96 p-6 shadow-[0_24px_80px_rgba(28,25,23,0.22)] sm:p-8 md:p-10"
          >
            <div className="mb-2 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-stone-300 bg-white/95 text-[#1C1917] shadow-sm transition-colors hover:border-[#0891B2] hover:text-[#0891B2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <CaseStudyView project={project} showFullPageLink />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
