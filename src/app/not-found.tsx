import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FAF7F2] bg-cyber-grid px-4 py-20"
    >
      <div className="glass-panel relative z-10 max-w-lg rounded-3xl p-8 text-center sm:p-12">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#0891B2]/30 bg-[#0891B2]/10 text-[#0891B2] shadow-sm">
          <Terminal className="h-6 w-6" aria-hidden="true" />
        </div>

        <p className="font-mono text-xs tracking-widest text-[#DB2777] uppercase">
          404 // Route Not Found
        </p>

        <h1 className="mt-3 font-heading text-3xl font-bold text-[#1C1917] sm:text-4xl">
          Endpoint Does Not Exist
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
          The page you requested isn&apos;t registered in this portfolio. Head
          back to the main runtime or inspect my featured projects.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#0891B2] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(109,40,217,0.25)] transition-all hover:brightness-110"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>

          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white/80 px-5 py-3 font-mono text-xs text-[#1C1917] transition-colors hover:border-[#0891B2]"
          >
            View Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
