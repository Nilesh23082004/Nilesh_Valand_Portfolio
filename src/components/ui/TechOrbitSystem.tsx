"use client";

import { useState } from "react";
import Image from "next/image";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { TechLogoIcon } from "@/components/ui/TechLogos";
import { cn } from "@/lib/utils";

interface OrbitNode {
  name: string;
  role: string;
  angleDeg: number;
}

const INNER_RING: OrbitNode[] = [
  { name: "Python", role: "Core Language & Async Runtime", angleDeg: 30 },
  { name: "FastAPI", role: "High-Speed REST & Streaming APIs", angleDeg: 150 },
  { name: "LangGraph", role: "Stateful AI Agent Orchestration", angleDeg: 270 },
];

const MIDDLE_RING: OrbitNode[] = [
  { name: "PostgreSQL", role: "Relational Persistence & Logs", angleDeg: 0 },
  { name: "Redis", role: "Caching & Broker Messaging", angleDeg: 90 },
  { name: "Pinecone", role: "Vector Search & RAG Pipelines", angleDeg: 180 },
  { name: "ElevenLabs", role: "Real-Time STT & TTS Voice", angleDeg: 270 },
];

const OUTER_RING: OrbitNode[] = [
  { name: "JavaScript", role: "Frontend & Full-Stack Interactivity", angleDeg: 22 },
  { name: "HTML5", role: "Semantic Web Structure", angleDeg: 94 },
  { name: "CSS3", role: "Responsive Styling & Motion", angleDeg: 166 },
  { name: "Celery", role: "Distributed Task & Beat Queues", angleDeg: 238 },
  { name: "SQL", role: "Data Modeling & Queries", angleDeg: 310 },
];

function OrbitTrack({
  nodes,
  radiusPx,
  durationSec,
  reverse = false,
  paused,
  prefersReduced,
  activeNode,
  onSelectNode,
}: {
  nodes: OrbitNode[];
  radiusPx: number;
  durationSec: number;
  reverse?: boolean;
  paused: boolean;
  prefersReduced: boolean;
  activeNode: OrbitNode | null;
  onSelectNode: (node: OrbitNode | null) => void;
}) {
  const size = radiusPx * 2;

  return (
    <div
      style={{
        width: size,
        height: size,
        animation: prefersReduced
          ? undefined
          : `${reverse ? "orbit-spin-reverse" : "orbit-spin"} ${durationSec}s linear infinite`,
        animationPlayState: paused ? "paused" : "running",
      }}
      className="pointer-events-none absolute inset-0 m-auto rounded-full border border-stone-300/80"
    >
      {nodes.map((node) => {
        const rad = (node.angleDeg * Math.PI) / 180;
        const x = radiusPx + Math.cos(rad) * radiusPx;
        const y = radiusPx + Math.sin(rad) * radiusPx;
        const isActive = activeNode?.name === node.name;

        return (
          <div
            key={node.name}
            style={{
              left: x,
              top: y,
              transform: "translate(-50%, -50%)",
            }}
            className="pointer-events-auto absolute"
          >
            {/* Counter-rotate keeps each planet logo upright while orbiting */}
            <button
              type="button"
              onMouseEnter={() => onSelectNode(node)}
              onMouseLeave={() => onSelectNode(null)}
              onFocus={() => onSelectNode(node)}
              onBlur={() => onSelectNode(null)}
              style={{
                animation: prefersReduced
                  ? undefined
                  : `${reverse ? "orbit-spin" : "orbit-spin-reverse"} ${durationSec}s linear infinite`,
                animationPlayState: paused ? "paused" : "running",
              }}
              className={cn(
                "flex cursor-pointer items-center gap-1.5 rounded-xl border bg-white/95 px-2.5 py-1.5 shadow-[0_6px_18px_rgba(28,25,23,0.08)] backdrop-blur-md transition-all duration-200",
                isActive
                  ? "scale-110 border-[#6D28D9] ring-2 ring-[#6D28D9]/20"
                  : "border-stone-200/90 hover:border-[#0891B2]"
              )}
              aria-label={`${node.name}: ${node.role}`}
            >
              <TechLogoIcon name={node.name} className="h-4 w-4 shrink-0" />
              <span className="font-mono text-[10.5px] font-semibold text-[#1C1917]">
                {node.name}
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function TechOrbitSystem({ className }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  const [activeNode, setActiveNode] = useState<OrbitNode | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setActiveNode(null);
      }}
      className={cn(
        "relative flex w-full flex-col items-center justify-center",
        className
      )}
    >
      {/* Centered Responsive Orbital Stage */}
      <div className="relative flex h-[290px] w-full max-w-[300px] items-center justify-center min-[380px]:h-[340px] min-[380px]:max-w-[350px] sm:h-[430px] sm:max-w-[440px]">
        {/* Soft warm background disc behind orbit */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-full border border-dashed border-stone-300/60 bg-gradient-to-br from-[#6D28D9]/[0.05] via-white/40 to-[#0891B2]/[0.06] sm:inset-4"
        />

        {/* Fixed 440x440 coordinate space scaled cleanly by breakpoint */}
        <div className="relative h-[440px] w-[440px] shrink-0 origin-center scale-[0.58] min-[380px]:scale-[0.68] sm:scale-[0.88] lg:scale-[0.92]">
          <OrbitTrack
            nodes={OUTER_RING}
            radiusPx={208}
            durationSec={46}
            paused={isHovered}
            prefersReduced={prefersReduced}
            activeNode={activeNode}
            onSelectNode={setActiveNode}
          />
          <OrbitTrack
            nodes={MIDDLE_RING}
            radiusPx={150}
            durationSec={34}
            reverse
            paused={isHovered}
            prefersReduced={prefersReduced}
            activeNode={activeNode}
            onSelectNode={setActiveNode}
          />
          <OrbitTrack
            nodes={INNER_RING}
            radiusPx={92}
            durationSec={22}
            paused={isHovered}
            prefersReduced={prefersReduced}
            activeNode={activeNode}
            onSelectNode={setActiveNode}
          />

          {/* Center Core Portrait Hub */}
          <div className="pointer-events-none absolute inset-0 m-auto h-22 w-22 rounded-full bg-gradient-to-br from-[#6D28D9] via-[#0891B2] to-[#DB2777] p-[2.5px] shadow-[0_12px_32px_rgba(109,40,217,0.2)]">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-[#FAF7F2]">
              <Image
                src="/images/nilesh-avatar.png"
                alt={PORTFOLIO_DATA.profile.name}
                width={88}
                height={88}
                unoptimized
                priority
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Live Orbit Readout Pill */}
      <div className="glass-panel mt-2 flex max-w-full items-center gap-2 rounded-xl px-3.5 py-2 text-center font-mono text-[11px] text-[#44403C] sm:mt-3 sm:px-4 sm:text-xs">
        <span className="h-2 w-2 shrink-0 rounded-full bg-[#0891B2]" />
        {activeNode ? (
          <span>
            <strong className="text-[#6D28D9]">{activeNode.name}</strong> —{" "}
            {activeNode.role}
          </span>
        ) : (
          <span>Tap or hover any orbiting tech node</span>
        )}
      </div>
    </div>
  );
}
