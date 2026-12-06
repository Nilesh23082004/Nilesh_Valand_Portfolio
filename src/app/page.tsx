import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { HowIBuildSection } from "@/components/sections/HowIBuildSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function HomePage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PORTFOLIO_DATA.profile.name,
    jobTitle: PORTFOLIO_DATA.profile.role,
    email: `mailto:${PORTFOLIO_DATA.profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ahmedabad",
      addressCountry: "India",
    },
    worksFor: {
      "@type": "Organization",
      name: "The One Technologies",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Gujarat University",
    },
    sameAs: [PORTFOLIO_DATA.profile.linkedinUrl],
  };

  return (
    <div className="relative min-h-screen bg-[#FAF7F2] bg-cyber-grid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <HowIBuildSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
