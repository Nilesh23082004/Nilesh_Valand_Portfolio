"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ArchitectureDiagramProps {
  projectId: string;
}

interface DiagramNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  stroke: string;
  glow: string;
}

interface DiagramEdge {
  d: string;
  color: string;
  bidirectional?: boolean;
}

const KALIMERA_NODES: DiagramNode[] = [
  {
    id: "call",
    x: 20,
    y: 44,
    w: 136,
    h: 66,
    title: "Inbound / Outbound",
    sub: "Voice Call + Campaigns",
    stroke: "#22D3EE",
    glow: "rgba(34,211,238,0.22)",
  },
  {
    id: "stt",
    x: 196,
    y: 44,
    w: 132,
    h: 66,
    title: "ElevenLabs STT",
    sub: "Real-Time Audio Stream",
    stroke: "#7C3AED",
    glow: "rgba(124,58,237,0.25)",
  },
  {
    id: "langgraph",
    x: 368,
    y: 44,
    w: 152,
    h: 66,
    title: "LangGraph Agent",
    sub: "Stateful Graph + Config",
    stroke: "#22D3EE",
    glow: "rgba(34,211,238,0.25)",
  },
  {
    id: "rag",
    x: 368,
    y: 162,
    w: 152,
    h: 66,
    title: "Pinecone RAG",
    sub: "Vector Context Retrieval",
    stroke: "#F472B6",
    glow: "rgba(244,114,182,0.25)",
  },
  {
    id: "llm",
    x: 560,
    y: 44,
    w: 144,
    h: 66,
    title: "Dynamic LLM",
    sub: "Model Routing Layer",
    stroke: "#7C3AED",
    glow: "rgba(124,58,237,0.25)",
  },
  {
    id: "tts",
    x: 744,
    y: 44,
    w: 136,
    h: 66,
    title: "ElevenLabs TTS",
    sub: "Low-Latency Synthesis",
    stroke: "#22D3EE",
    glow: "rgba(34,211,238,0.25)",
  },
  {
    id: "celery",
    x: 560,
    y: 162,
    w: 320,
    h: 66,
    title: "Celery / Beat • Redis • PostgreSQL",
    sub: "Call Logs, Campaigns & Usage-Based Billing",
    stroke: "#F472B6",
    glow: "rgba(244,114,182,0.2)",
  },
];

const KALIMERA_EDGES: DiagramEdge[] = [
  { d: "M 156 77 L 196 77", color: "#22D3EE" },
  { d: "M 328 77 L 368 77", color: "#7C3AED" },
  { d: "M 444 110 L 444 162", color: "#F472B6", bidirectional: true },
  { d: "M 520 77 L 560 77", color: "#22D3EE" },
  { d: "M 704 77 L 744 77", color: "#7C3AED" },
  { d: "M 632 110 L 632 162", color: "#F472B6" },
  { d: "M 812 110 L 812 162", color: "#22D3EE" },
];

const SEO_NODES: DiagramNode[] = [
  {
    id: "seed",
    x: 20,
    y: 44,
    w: 132,
    h: 66,
    title: "Target Domain",
    sub: "Sitemap & robots.txt",
    stroke: "#22D3EE",
    glow: "rgba(34,211,238,0.22)",
  },
  {
    id: "crawler",
    x: 192,
    y: 44,
    w: 154,
    h: 66,
    title: "Hybrid Crawler",
    sub: "BeautifulSoup + Selenium",
    stroke: "#7C3AED",
    glow: "rgba(124,58,237,0.25)",
  },
  {
    id: "tech",
    x: 386,
    y: 44,
    w: 158,
    h: 66,
    title: "Technical Checks",
    sub: "Meta, Canonicals, OG, Links",
    stroke: "#22D3EE",
    glow: "rgba(34,211,238,0.25)",
  },
  {
    id: "ai",
    x: 386,
    y: 162,
    w: 158,
    h: 66,
    title: "AI & GSC Signals",
    sub: "Keyword Stuffing & Dupes",
    stroke: "#F472B6",
    glow: "rgba(244,114,182,0.25)",
  },
  {
    id: "score",
    x: 584,
    y: 44,
    w: 140,
    h: 66,
    title: "Scoring Engine",
    sub: "Weighted Audit Metrics",
    stroke: "#7C3AED",
    glow: "rgba(124,58,237,0.25)",
  },
  {
    id: "pdf",
    x: 760,
    y: 44,
    w: 120,
    h: 66,
    title: "PDF Export",
    sub: "Structured Report",
    stroke: "#22D3EE",
    glow: "rgba(34,211,238,0.25)",
  },
];

const SEO_EDGES: DiagramEdge[] = [
  { d: "M 152 77 L 192 77", color: "#22D3EE" },
  { d: "M 346 77 L 386 77", color: "#7C3AED" },
  { d: "M 346 95 Q 362 195 386 195", color: "#F472B6" },
  { d: "M 544 77 L 584 77", color: "#22D3EE" },
  { d: "M 544 195 Q 654 195 654 110", color: "#F472B6" },
  { d: "M 724 77 L 760 77", color: "#7C3AED" },
];

export function ArchitectureDiagram({ projectId }: ArchitectureDiagramProps) {
  const prefersReduced = useReducedMotion();
  const isKalimera = projectId === "kalimera-ai";
  const nodes = isKalimera ? KALIMERA_NODES : SEO_NODES;
  const edges = isKalimera ? KALIMERA_EDGES : SEO_EDGES;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-stone-300/80 bg-[#F3EFE7]/85 p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#57534E]">
        <span className="font-semibold text-[#0891B2]">
          SYSTEM ARCHITECTURE FLOW //{" "}
          {isKalimera ? "REAL-TIME VOICE LOOP" : "CRAWL & AUDIT PIPELINE"}
        </span>
        <span>
          <span className="sm:hidden">Swipe diagram →</span>
          <span className="hidden sm:inline">FastAPI Async Runtime</span>
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 900 250"
          className="h-auto min-w-[660px] w-full"
          role="img"
          aria-label={
            isKalimera
              ? "Kalimera.ai architecture flow: Call to ElevenLabs STT to LangGraph Agent and Pinecone RAG to Dynamic LLM to ElevenLabs TTS and Celery Billing"
              : "SEO Audit Platform architecture flow: Target Domain to Hybrid Crawler to Technical Checks and AI GSC Analysis to Scoring Engine and PDF Export"
          }
        >
          <defs>
            <marker
              id="arrow-cyan"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#22D3EE" />
            </marker>
            <marker
              id="arrow-violet"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#7C3AED" />
            </marker>
            <marker
              id="arrow-pink"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#F472B6" />
            </marker>
          </defs>

          {/* Animated connecting edges */}
          {edges.map((edge, idx) => {
            const markerId =
              edge.color === "#22D3EE"
                ? "url(#arrow-cyan)"
                : edge.color === "#F472B6"
                  ? "url(#arrow-pink)"
                  : "url(#arrow-violet)";

            return (
              <g key={idx}>
                <path
                  d={edge.d}
                  fill="none"
                  stroke={edge.color}
                  strokeOpacity={0.28}
                  strokeWidth={2}
                  markerEnd={markerId}
                  markerStart={edge.bidirectional ? markerId : undefined}
                />
                {!prefersReduced && (
                  <motion.path
                    d={edge.d}
                    fill="none"
                    stroke={edge.color}
                    strokeWidth={2.5}
                    strokeDasharray="6 10"
                    initial={{ strokeDashoffset: 32 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      ease: "linear",
                      delay: idx * 0.12,
                    }}
                  />
                )}
              </g>
            );
          })}

          {/* Architecture Nodes */}
          {nodes.map((node) => (
            <g key={node.id}>
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx={12}
                fill="#FFFFFF"
                stroke={node.stroke}
                strokeOpacity={0.75}
                strokeWidth={1.6}
              />
              <rect
                x={node.x + 2}
                y={node.y + 2}
                width={node.w - 4}
                height={node.h - 4}
                rx={10}
                fill={node.glow}
                opacity={0.14}
              />
              <text
                x={node.x + node.w / 2}
                y={node.y + 28}
                textAnchor="middle"
                fill="#1C1917"
                fontSize="12.5"
                fontWeight="600"
                fontFamily="var(--font-space-grotesk), sans-serif"
              >
                {node.title}
              </text>
              <text
                x={node.x + node.w / 2}
                y={node.y + 47}
                textAnchor="middle"
                fill="#57534E"
                fontSize="10"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {node.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
