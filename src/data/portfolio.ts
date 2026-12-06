export interface SkillCategory {
  id: string;
  label: string;
  accent: "violet" | "cyan" | "pink";
  description: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  project: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  focus: string;
}

export type ProjectCategoryTag = "AI" | "Voice" | "Automation";

export interface ProjectPipelineStep {
  stage: string;
  detail: string;
  tech: string;
}

export interface ProjectMediaConfig {
  // Drop your video in public/videos/ and set previewVideo to e.g. "/videos/kalimera-demo.mp4"
  previewVideo: string;
  // Drop your poster/screenshot in public/images/ and set posterImage to e.g. "/images/kalimera-poster.png"
  posterImage: string;
  videoPlaceholderPath: string;
  screenshotPlaceholderPath: string;
  galleryPlaceholders: {
    label: string;
    path: string;
  }[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  tags: ProjectCategoryTag[];
  accent: "violet" | "cyan";
  description: string;
  problem: string;
  challenges: string[];
  features: string[];
  stack: string[];
  liveUrl: string; // Add Live Demo URL here when ready
  githubUrl: string; // Add GitHub Repo URL here when ready
  media: ProjectMediaConfig;
  pipeline: ProjectPipelineStep[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Nilesh Valand",
    initials: "NV",
    role: "Software Engineer | Python & AI Backend Developer",
    shortRole: "Python & AI Backend Engineer",
    location: "Ahmedabad, India",
    email: "nileshparekh2308@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/nilesh-valand-627557389",
    linkedinDisplay: "linkedin.com/in/nilesh-valand-627557389",
    githubUrl: "", // Add your GitHub profile URL here when ready
    avatarImage: "/images/nilesh-valand.jpg",
    resumeUrl: "/Nilesh_Valand_Resume.pdf",
    heroRoles: [
      "Python & AI Backend Developer",
      "LLM Agent Builder",
      "Voice AI Engineer",
    ],
    summary:
      "Builds backend systems for AI-powered voice and automation platforms using Python, FastAPI, LangGraph. Skilled in LLM agent workflows, RAG pipelines, real-time STT/TTS, async processing with Celery and Redis.",
    heroTagline:
      "Architecting low-latency AI voice pipelines, stateful LangGraph agents, and distributed Python backends.",
    focusAreas: [
      {
        title: "Voice & LLM Orchestration",
        detail:
          "Stateful LangGraph agent workflows, dynamic LLM routing, and real-time ElevenLabs STT/TTS pipelines.",
      },
      {
        title: "Retrieval-Augmented Generation",
        detail:
          "Domain-grounded context retrieval backed by Pinecone vector indexing for responsive agent knowledge.",
      },
      {
        title: "Async & Distributed Systems",
        detail:
          "High-throughput FastAPI services paired with Celery workers, Celery Beat schedules, Redis, and PostgreSQL.",
      },
    ],
  },

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Architecture", href: "#architecture" },
    { label: "Contact", href: "#contact" },
  ],

  skillCategories: [
    {
      id: "languages",
      label: "Languages",
      accent: "cyan",
      description: "Core programming and relational query languages.",
      items: ["Python", "JavaScript", "SQL"],
    },
    {
      id: "backend-frameworks",
      label: "Backend & Frameworks",
      accent: "violet",
      description: "Async APIs, agent graphs, task queues, and web crawling.",
      items: [
        "FastAPI",
        "LangGraph",
        "Celery",
        "Celery Beat",
        "BeautifulSoup",
        "Selenium",
      ],
    },
    {
      id: "ai-voice",
      label: "AI & Voice",
      accent: "pink",
      description: "Conversational AI, semantic retrieval, and voice synthesis.",
      items: ["LLMs", "RAG", "AI Agents", "ElevenLabs", "Pinecone"],
    },
    {
      id: "databases-messaging",
      label: "Databases & Messaging",
      accent: "cyan",
      description: "Transactional persistence, caching, and message brokering.",
      items: ["PostgreSQL", "Redis"],
    },
    {
      id: "tools",
      label: "Tools",
      accent: "violet",
      description: "Service integrations and version-controlled workflows.",
      items: ["REST APIs", "Google Search Console API", "Git", "GitHub"],
    },
  ] satisfies SkillCategory[],

  experience: [
    {
      role: "Software Engineer",
      company: "The One Technologies",
      period: "Jan 2026 – Present",
      location: "Ahmedabad, India",
      project: "Kalimera.ai",
      summary:
        "Engineering the backend architecture of Kalimera.ai, an AI voice agent platform powering real-time conversational workflows, telephony campaigns, and metered usage billing.",
      highlights: [
        "Architected stateful LangGraph agent workflows and dynamic LLM routing for the Kalimera.ai AI voice agent backend.",
        "Engineered Pinecone RAG pipelines to ground real-time conversational responses in relevant domain context.",
        "Integrated live ElevenLabs STT/TTS voice streams alongside configurable voice agent profiles.",
        "Built inbound and outbound calling orchestration, campaign management, and structured call logging pipelines.",
        "Implemented usage-based billing and asynchronous background execution using Celery, Celery Beat, Redis, and PostgreSQL.",
      ],
      stack: [
        "Python",
        "FastAPI",
        "LangGraph",
        "Pinecone",
        "ElevenLabs",
        "PostgreSQL",
        "Redis",
        "Celery",
        "Celery Beat",
      ],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      degree: "MSc IT",
      institution: "Gujarat University",
      period: "2024 – 2026",
      focus: "Master of Science in Information Technology",
    },
    {
      degree: "BSc IT",
      institution: "Gujarat University",
      period: "2021 – 2024",
      focus: "Bachelor of Science in Information Technology",
    },
  ] satisfies EducationItem[],

  projects: [
    {
      id: "kalimera-ai",
      slug: "kalimera-ai",
      title: "Kalimera.ai",
      subtitle: "AI Voice Agent Platform Backend",
      category: "Production AI & Voice Architecture",
      tags: ["AI", "Voice", "Automation"],
      accent: "violet",
      description:
        "Backend platform for autonomous AI voice agents handling real-time inbound and outbound phone calls, dynamic LLM orchestration, semantic RAG retrieval, campaign scheduling, and metered usage billing.",
      problem:
        "AI voice agents require low-latency coordination across speech recognition, stateful reasoning, domain-specific retrieval, and speech synthesis while concurrently managing inbound/outbound call campaigns, structured logs, and accurate usage-based billing.",
      challenges: [
        "Orchestrating stateful multi-turn voice conversations with dynamic LLM routing across configurable agent profiles.",
        "Grounding live spoken responses through Pinecone RAG retrieval alongside real-time ElevenLabs STT/TTS streams.",
        "Decoupling campaign execution, call log persistence, and usage-based billing through Celery, Celery Beat, Redis, and PostgreSQL.",
      ],
      features: [
        "LangGraph stateful agent workflows with dynamic LLM routing",
        "Pinecone vector RAG pipeline for contextual agent responses",
        "Real-time ElevenLabs STT/TTS voice interaction loop",
        "Agent configuration, inbound/outbound calling & campaign management",
        "Detailed call logs and usage-based billing architecture",
        "Distributed task orchestration with Celery, Celery Beat, Redis & PostgreSQL",
      ],
      stack: [
        "Python",
        "FastAPI",
        "LangGraph",
        "Pinecone",
        "ElevenLabs",
        "PostgreSQL",
        "Redis",
        "Celery",
        "Celery Beat",
      ],
      liveUrl: "",
      githubUrl: "",
      media: {
        previewVideo: "",
        posterImage: "/images/kalimera-preview.jpg",
        videoPlaceholderPath: "public/videos/kalimera-demo.mp4",
        screenshotPlaceholderPath: "public/images/kalimera-preview.jpg",
        galleryPlaceholders: [
          {
            label: "Voice Agent Config & Flow Screenshot",
            path: "public/images/kalimera-agent-flow.png",
          },
          {
            label: "Campaign & Call Logs Dashboard Screenshot",
            path: "public/images/kalimera-call-logs.png",
          },
        ],
      },
      pipeline: [
        {
          stage: "01. Call & Audio Stream",
          detail:
            "Inbound/outbound call session triggers real-time ElevenLabs STT transcription.",
          tech: "ElevenLabs STT • FastAPI",
        },
        {
          stage: "02. Context & Routing",
          detail:
            "LangGraph workflow retrieves domain chunks from Pinecone and selects optimal LLM route.",
          tech: "LangGraph • Pinecone RAG",
        },
        {
          stage: "03. Speech Synthesis",
          detail:
            "Agent response streams back through ElevenLabs TTS with configured voice persona.",
          tech: "ElevenLabs TTS • LLMs",
        },
        {
          stage: "04. Async Metering & Logs",
          detail:
            "Celery workers persist call logs, schedule campaigns via Celery Beat, and meter usage billing.",
          tech: "Celery • Redis • PostgreSQL",
        },
      ],
    },
    {
      id: "seo-audit-platform",
      slug: "seo-audit-platform",
      title: "SEO Audit & Optimization Platform",
      subtitle: "Automated Technical & AI Content Auditing Engine",
      category: "Web Crawling & AI Analysis",
      tags: ["AI", "Automation"],
      accent: "cyan",
      description:
        "End-to-end SEO auditing backend combining headless browser and HTML crawling with technical rule validation, AI-driven keyword-stuffing and content quality analysis, weighted scoring, and downloadable PDF reporting.",
      problem:
        "Manual technical SEO audits struggle to consistently inspect JavaScript-rendered pages, validate metadata and link integrity across a site, detect duplicate content or keyword stuffing, and compile clear client-ready reports.",
      challenges: [
        "Combining fast HTML parsing (BeautifulSoup) with browser-rendered DOM extraction (Selenium) across diverse site structures.",
        "Evaluating technical rules (meta tags, headings, canonicals, OpenGraph, broken links, redirects, ALT text, sitemap, robots.txt) alongside duplicate content checks.",
        "Integrating AI keyword-stuffing/content analysis and Google Search Console API signals into a unified scoring system with automated PDF export.",
      ],
      features: [
        "Hybrid site crawler built with BeautifulSoup and Selenium",
        "Technical audits: meta tags, headings hierarchy, canonicals & OpenGraph",
        "Link & asset checks: broken links, redirect chains, and image ALT text",
        "Crawlability & hygiene: sitemap, robots.txt, and duplicate content detection",
        "AI keyword-stuffing and content analysis with Google Search Console API signals",
        "Automated scoring system and structured PDF report export",
      ],
      stack: [
        "Python",
        "FastAPI",
        "BeautifulSoup",
        "Selenium",
        "LLMs",
        "Google Search Console API",
        "PostgreSQL",
        "REST APIs",
      ],
      liveUrl: "",
      githubUrl: "",
      media: {
        previewVideo: "",
        posterImage: "/images/seo-audit-preview.jpg",
        videoPlaceholderPath: "public/videos/seo-audit-demo.mp4",
        screenshotPlaceholderPath: "public/images/seo-audit-preview.jpg",
        galleryPlaceholders: [
          {
            label: "Technical Crawl & Scoring View Screenshot",
            path: "public/images/seo-audit-scoring.png",
          },
          {
            label: "Generated PDF Report Preview Screenshot",
            path: "public/images/seo-audit-pdf.png",
          },
        ],
      },
      pipeline: [
        {
          stage: "01. Hybrid Crawl",
          detail:
            "Extracts static DOM and JS-rendered pages using BeautifulSoup and Selenium.",
          tech: "BeautifulSoup • Selenium",
        },
        {
          stage: "02. Technical Checks",
          detail:
            "Audits meta tags, headings, canonicals, OpenGraph, ALT text, redirects, and broken links.",
          tech: "Python • Sitemap & Robots",
        },
        {
          stage: "03. AI Content Audit",
          detail:
            "Detects duplicate content, evaluates keyword stuffing, and inspects Search Console insights.",
          tech: "LLMs • Search Console API",
        },
        {
          stage: "04. Score & PDF Export",
          detail:
            "Computes actionable audit score and compiles a shareable PDF report.",
          tech: "Scoring Engine • PDF Export",
        },
      ],
    },
  ] as ProjectItem[],
};
