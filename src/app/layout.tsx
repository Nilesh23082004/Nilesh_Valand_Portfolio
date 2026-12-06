import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { NoiseOverlay } from "@/components/layout/NoiseOverlay";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Preloader } from "@/components/layout/Preloader";
import { getSiteUrl, SITE_NAME } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: SITE_NAME,
  title: {
    default: "Nilesh Valand | Python & AI Backend Developer",
    template: "%s | Nilesh Valand",
  },
  description:
    "Nilesh Valand — Software Engineer & Python AI Backend Developer in Ahmedabad, India. Building AI voice agent platforms, LangGraph workflows, RAG pipelines, FastAPI backends, and async Celery systems.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Nilesh Valand",
    "Nilesh Valand Portfolio",
    "Python Backend Developer",
    "AI Backend Engineer",
    "FastAPI",
    "LangGraph",
    "RAG Pipelines",
    "ElevenLabs",
    "Pinecone",
    "Celery",
    "PostgreSQL",
    "Redis",
    "Ahmedabad",
    "Kalimera.ai",
    "The One Technologies",
  ],
  authors: [{ name: SITE_NAME, url: siteUrl }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Nilesh Valand | Python & AI Backend Developer",
    description:
      "Building backend systems for AI-powered voice and automation platforms with Python, FastAPI, LangGraph, RAG, and Celery.",
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: "Nilesh Valand | Python & AI Backend Developer",
    description:
      "Backend systems for AI-powered voice and automation platforms using Python, FastAPI, LangGraph, Pinecone, and Celery.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#FAF7F2] text-[#1C1917] antialiased selection:bg-[#6D28D9]/20 selection:text-[#1C1917]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#7C3AED] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <Preloader />
          <ScrollProgress />
          <NoiseOverlay />
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
        <Analytics />
      </body>
    </html>
  );
}
