"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Terminal, Info, Sparkles } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";

interface PipelineNode {
  id: string;
  step: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  accent: "cyan" | "violet" | "pink";
  tooltipTitle: string;
  tooltipDetail: string;
  tooltipTech: string;
}

const PIPELINE_NODES: PipelineNode[] = [
  {
    id: "caller",
    step: "01",
    label: "Caller",
    sub: "Inbound / Outbound",
    x: 16,
    y: 78,
    accent: "cyan",
    tooltipTitle: "Caller Session",
    tooltipDetail:
      "Initiates or receives a live phone session managed by campaign scheduling and call-state tracking.",
    tooltipTech: "FastAPI • Inbound / Outbound",
  },
  {
    id: "stt",
    step: "02",
    label: "ElevenLabs STT",
    sub: "Speech-to-Text",
    x: 184,
    y: 36,
    accent: "violet",
    tooltipTitle: "Real-Time ElevenLabs STT",
    tooltipDetail:
      "Streams caller audio into live text transcripts so the agent workflow can respond without rigid turn delays.",
    tooltipTech: "ElevenLabs STT • Streaming",
  },
  {
    id: "langgraph",
    step: "03",
    label: "LangGraph Router",
    sub: "State & Routing",
    x: 352,
    y: 36,
    accent: "cyan",
    tooltipTitle: "LangGraph Agent Router",
    tooltipDetail:
      "Maintains conversational state, loads per-agent configuration, and dynamically routes each turn.",
    tooltipTech: "LangGraph • Dynamic Routing",
  },
  {
    id: "pinecone",
    step: "04",
    label: "Pinecone RAG",
    sub: "Vector Retrieval",
    x: 520,
    y: 36,
    accent: "pink",
    tooltipTitle: "Pinecone Vector RAG",
    tooltipDetail:
      "Queries domain embeddings in Pinecone to supply accurate, grounded knowledge context before generation.",
    tooltipTech: "Pinecone • RAG Pipeline",
  },
  {
    id: "llm",
    step: "05",
    label: "LLM",
    sub: "Dynamic Model",
    x: 520,
    y: 146,
    accent: "violet",
    tooltipTitle: "Dynamic LLM Execution",
    tooltipDetail:
      "Generates concise, context-aware conversational replies using the routed LLM and agent prompt profile.",
    tooltipTech: "LLMs • AI Agents",
  },
  {
    id: "tts",
    step: "06",
    label: "ElevenLabs TTS",
    sub: "Voice Synthesis",
    x: 268,
    y: 146,
    accent: "cyan",
    tooltipTitle: "Real-Time ElevenLabs TTS",
    tooltipDetail:
      "Synthesizes natural speech audio and streams it back to the caller while Celery logs call usage.",
    tooltipTech: "ElevenLabs TTS • Celery/Redis",
  },
];

const ACCENT_HEX: Record<PipelineNode["accent"], string> = {
  cyan: "#0891B2",
  violet: "#6D28D9",
  pink: "#DB2777",
};

const CODE_SNIPPET = `from fastapi import FastAPI
from langgraph.graph import StateGraph, END

app = FastAPI()

async def route_voice_turn(state: dict) -> dict:
    # 1. Ground query in Pinecone RAG
    context = await pinecone_rag.query(state["transcript"])
    # 2. Dynamic LLM routing by agent config
    llm = select_llm(state["agent_config"])
    reply = await llm.ainvoke(state["transcript"], context)
    return {**state, "reply": reply}

graph = StateGraph(dict)
graph.add_node("voice_router", route_voice_turn)
graph.set_entry_point("voice_router")
graph.add_edge("voice_router", END)
agent_app = graph.compile()`;

const PYTHON_KEYWORDS = new Set([
  "from",
  "import",
  "async",
  "def",
  "return",
]);

function highlightPythonLine(line: string) {
  const commentIndex = line.indexOf("#");
  const codePart = commentIndex >= 0 ? line.slice(0, commentIndex) : line;
  const commentPart = commentIndex >= 0 ? line.slice(commentIndex) : "";

  const tokenRegex =
    /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:from|import|async|def|return|await|dict)\b|\b(?:FastAPI|StateGraph|END)\b|[(){}[\].,:=]+)/g;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(codePart)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <span key={`plain-${keyIdx++}`}>
          {codePart.slice(lastIndex, match.index)}
        </span>
      );
    }

    const token = match[0];
    if (token.startsWith('"') || token.startsWith("'")) {
      nodes.push(
        <span key={`str-${keyIdx++}`} className="text-[#0E7490]">
          {token}
        </span>
      );
    } else if (PYTHON_KEYWORDS.has(token) || token === "await") {
      nodes.push(
        <span key={`kw-${keyIdx++}`} className="font-semibold text-[#BE185D]">
          {token}
        </span>
      );
    } else if (
      token === "FastAPI" ||
      token === "StateGraph" ||
      token === "END" ||
      token === "dict"
    ) {
      nodes.push(
        <span key={`cls-${keyIdx++}`} className="font-semibold text-[#0891B2]">
          {token}
        </span>
      );
    } else {
      nodes.push(
        <span key={`punc-${keyIdx++}`} className="text-[#6D28D9]">
          {token}
        </span>
      );
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < codePart.length) {
    nodes.push(
      <span key={`tail-${keyIdx++}`}>{codePart.slice(lastIndex)}</span>
    );
  }

  if (commentPart) {
    nodes.push(
      <span key={`cmt-${keyIdx++}`} className="text-[#78716C] italic">
        {commentPart}
      </span>
    );
  }

  return nodes;
}

export function HowIBuildSection() {
  const prefersReduced = useReducedMotion();
  const [hoveredNodeId, setHoveredNodeId] = useState<string>("langgraph");
  const terminalRef = useRef<HTMLDivElement>(null);

  const [typedLength, setTypedLength] = useState(CODE_SNIPPET.length);
  const [hasStartedTyping, setHasStartedTyping] = useState(false);

  // Trigger typing animation when terminal scrolls into view
  useEffect(() => {
    if (prefersReduced) {
      setTypedLength(CODE_SNIPPET.length);
      return;
    }

    setTypedLength(0);
    const el = terminalRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStartedTyping(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced || !hasStartedTyping) return;
    if (typedLength >= CODE_SNIPPET.length) return;

    const timer = setTimeout(() => {
      setTypedLength((prev) => Math.min(prev + 3, CODE_SNIPPET.length));
    }, 18);

    return () => clearTimeout(timer);
  }, [hasStartedTyping, typedLength, prefersReduced]);

  const handleReplay = () => {
    if (prefersReduced) return;
    setTypedLength(0);
    setHasStartedTyping(true);
  };

  const activeNode = useMemo(
    () =>
      PIPELINE_NODES.find((n) => n.id === hoveredNodeId) ?? PIPELINE_NODES[2],
    [hoveredNodeId]
  );

  const visibleCode = CODE_SNIPPET.slice(0, typedLength);
  const visibleLines = visibleCode.split("\n");
  const isTypingDone = typedLength >= CODE_SNIPPET.length;

  return (
    <section id="architecture" className="relative py-24 sm:py-32">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="05 // ARCHITECTURE"
          title="How I Build AI Systems"
          description="Real-time voice orchestration combining streaming speech, LangGraph state routing, Pinecone RAG, and FastAPI async execution."
          accent="cyan"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Interactive Voice-Agent Pipeline Diagram */}
          <GlassCard
            hoverable={false}
            className="flex min-w-0 flex-col justify-between p-5 sm:p-7 lg:col-span-7"
          >
            <div className="min-w-0">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#0891B2]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  VOICE-AGENT LOOP
                </span>
                <span className="font-mono text-[11px] text-[#57534E]">
                  <span className="sm:hidden">Swipe &amp; tap nodes →</span>
                  <span className="hidden sm:inline">
                    Hover or tap any node to inspect
                  </span>
                </span>
              </div>

              <div className="w-full overflow-x-auto rounded-2xl border border-stone-300/80 bg-[#F3EFE7]/90 p-3 sm:p-4">
                <svg
                  viewBox="0 0 680 232"
                  className="h-auto min-w-[560px] w-full"
                  role="img"
                  aria-label="Interactive AI Voice Agent Pipeline: Caller to ElevenLabs STT to LangGraph Router to Pinecone RAG to LLM to ElevenLabs TTS and back to Caller"
                >
                  <defs>
                    <filter id="packet-glow" x="-80%" y="-80%" width="260%" height="260%">
                      <feGaussianBlur stdDeviation="2.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Pipeline Loop Path */}
                  <path
                    d="M 156 104 L 184 64 L 352 64 L 520 64 L 590 92 L 590 146 L 520 174 L 408 174 L 268 174 L 86 174 L 86 134"
                    fill="none"
                    stroke="rgba(120,113,108,0.22)"
                    strokeWidth={2}
                  />

                  {/* Connecting directional segments */}
                  {[
                    "M 156 94 L 184 66",
                    "M 324 64 L 352 64",
                    "M 492 64 L 520 64",
                    "M 590 92 L 590 146",
                    "M 520 174 L 408 174",
                    "M 268 174 L 86 174 L 86 134",
                  ].map((d, idx) => (
                    <motion.path
                      key={idx}
                      d={d}
                      fill="none"
                      stroke={idx % 2 === 0 ? "#0891B2" : "#6D28D9"}
                      strokeOpacity={0.65}
                      strokeWidth={2}
                      strokeDasharray="5 7"
                      animate={
                        prefersReduced ? undefined : { strokeDashoffset: [24, 0] }
                      }
                      transition={{
                        duration: 1.3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  ))}

                  {/* Glowing data packets traveling around the full voice loop */}
                  {!prefersReduced && (
                    <>
                      <motion.circle
                        r={5}
                        fill="#0891B2"
                        filter="url(#packet-glow)"
                        animate={{
                          cx: [86, 184, 352, 520, 590, 590, 408, 268, 86, 86],
                          cy: [106, 64, 64, 64, 64, 174, 174, 174, 174, 106],
                        }}
                        transition={{
                          duration: 5.5,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                      <motion.circle
                        r={4.5}
                        fill="#DB2777"
                        filter="url(#packet-glow)"
                        animate={{
                          cx: [520, 590, 590, 408, 268, 86, 86, 184, 352, 520],
                          cy: [64, 64, 174, 174, 174, 174, 106, 64, 64, 64],
                        }}
                        transition={{
                          duration: 5.5,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    </>
                  )}

                  {/* Interactive Pipeline Nodes */}
                  {PIPELINE_NODES.map((node) => {
                    const isSelected = hoveredNodeId === node.id;
                    const color = ACCENT_HEX[node.accent];

                    return (
                      <g
                        key={node.id}
                        tabIndex={0}
                        role="button"
                        aria-label={`${node.label}: ${node.tooltipDetail}`}
                        onMouseEnter={() => setHoveredNodeId(node.id)}
                        onFocus={() => setHoveredNodeId(node.id)}
                        onClick={() => setHoveredNodeId(node.id)}
                        className="cursor-pointer outline-none"
                      >
                        <rect
                          x={node.x}
                          y={node.y}
                          width={140}
                          height={56}
                          rx={12}
                          fill={isSelected ? "#FFFFFF" : "#FAF7F2"}
                          stroke={color}
                          strokeOpacity={isSelected ? 1 : 0.6}
                          strokeWidth={isSelected ? 2.4 : 1.4}
                        />
                        <text
                          x={node.x + 11}
                          y={node.y + 22}
                          fill={color}
                          fontSize="9.5"
                          fontWeight="600"
                          fontFamily="var(--font-jetbrains-mono), monospace"
                        >
                          {node.step}
                        </text>
                        <text
                          x={node.x + 29}
                          y={node.y + 22}
                          fill="#1C1917"
                          fontSize="11"
                          fontWeight="600"
                          fontFamily="var(--font-space-grotesk), sans-serif"
                        >
                          {node.label}
                        </text>
                        <text
                          x={node.x + 11}
                          y={node.y + 40}
                          fill="#57534E"
                          fontSize="9.5"
                          fontFamily="var(--font-jetbrains-mono), monospace"
                        >
                          {node.sub}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Interactive Hover Tooltip Panel */}
            <div className="mt-5 rounded-2xl border border-[#0891B2]/30 bg-white/85 p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Info
                    className="h-4 w-4 text-[#0891B2]"
                    aria-hidden="true"
                  />
                  <span className="font-heading text-sm font-semibold text-[#1C1917]">
                    {activeNode.tooltipTitle}
                  </span>
                </div>
                <span className="rounded-md border border-[#6D28D9]/25 bg-[#6D28D9]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#5B21B6]">
                  {activeNode.tooltipTech}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#44403C] sm:text-sm">
                {activeNode.tooltipDetail}
              </p>
            </div>
          </GlassCard>

          {/* Right: Light Frosted Glass IDE Card (no dark black screen) */}
          <div ref={terminalRef} className="min-w-0 lg:col-span-5">
            <GlassCard
              hoverable={false}
              className="flex h-full flex-col overflow-hidden border-stone-300/80"
            >
              {/* Terminal Header */}
              <div className="flex items-center justify-between border-b border-stone-200 bg-white/90 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#DB2777]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#6D28D9]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0891B2]" />
                  <span className="ml-2 font-mono text-xs font-medium text-[#44403C]">
                    voice_router.py
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {!prefersReduced && (
                    <button
                      type="button"
                      onClick={handleReplay}
                      aria-label="Replay typing code animation"
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-[#44403C] transition-colors hover:border-[#0891B2] hover:text-[#0891B2]"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      Replay
                    </button>
                  )}
                  <Terminal
                    className="h-4 w-4 text-[#0891B2]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Syntax-highlighted animated typing body */}
              <pre className="flex-1 overflow-x-auto bg-[#FBF9F5] p-5 font-mono text-xs leading-6 text-[#1C1917] sm:text-[12.5px]">
                <code>
                  {visibleLines.map((line, index) => {
                    const isLastLine = index === visibleLines.length - 1;
                    return (
                      <div key={index} className="flex">
                        <span className="mr-4 inline-block w-5 shrink-0 select-none text-right text-[#A8A29E]">
                          {index + 1}
                        </span>
                        <span className="whitespace-pre">
                          {highlightPythonLine(line)}
                          {isLastLine && !isTypingDone && (
                            <span
                              aria-hidden="true"
                              className="ml-0.5 inline-block h-4 w-[7px] translate-y-[2px] animate-pulse bg-[#0891B2]"
                            />
                          )}
                        </span>
                      </div>
                    );
                  })}
                </code>
              </pre>

              {/* Terminal Footer */}
              <div className="flex items-center justify-between border-t border-stone-200 bg-white/90 px-4 py-2.5 font-mono text-[11px] text-[#57534E]">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#0891B2]" />
                  FastAPI + LangGraph
                </span>
                <span className="font-semibold text-[#DB2777]">
                  {isTypingDone ? "graph.compiled()" : "typing..."}
                </span>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
