import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { CaseStudyView } from "@/components/projects/CaseStudyView";
import { Footer } from "@/components/layout/Footer";
import { SITE_NAME } from "@/lib/site";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PORTFOLIO_DATA.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${SITE_NAME}`,
      description: project.description,
      siteName: SITE_NAME,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PORTFOLIO_DATA.projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="relative min-h-screen bg-[#FAF7F2] bg-cyber-grid">
      <div className="mx-auto max-w-5xl px-4 pt-12 pb-24 sm:px-6 sm:pt-16">
        <Link
          href="/#projects"
          className="mb-8 inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white/80 px-4 py-2 font-mono text-xs text-[#1C1917] shadow-sm transition-colors hover:border-[#0891B2] hover:text-[#0891B2]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Portfolio
        </Link>

        <div className="glass-panel rounded-3xl p-6 sm:p-10">
          <CaseStudyView project={project} />
        </div>
      </div>

      <Footer />
    </div>
  );
}
