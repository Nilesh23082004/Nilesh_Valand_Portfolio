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
import { getSiteUrl, SITE_NAME } from "@/lib/site";

export default function HomePage() {
  const siteUrl = getSiteUrl();

  // WebSite schema instructs Google Search to display "Nilesh Valand" as the Site Name instead of "Vercel"
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: ["Nilesh.dev", "Nilesh Valand Portfolio"],
    url: siteUrl,
  };

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PORTFOLIO_DATA.profile.name,
    url: siteUrl,
    image: `${siteUrl}/images/nilesh-valand.jpg`,
    jobTitle: PORTFOLIO_DATA.profile.role,
    email: `mailto:${PORTFOLIO_DATA.profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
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
    sameAs: [
      PORTFOLIO_DATA.profile.linkedinUrl,
      ...(PORTFOLIO_DATA.profile.githubUrl
        ? [PORTFOLIO_DATA.profile.githubUrl]
        : []),
    ],
  };

  return (
    <div className="relative min-h-screen bg-[#FAF7F2] bg-cyber-grid">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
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
