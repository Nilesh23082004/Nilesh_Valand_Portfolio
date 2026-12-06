"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { TechLogoIcon } from "@/components/ui/TechLogos";
import { cn } from "@/lib/utils";

export interface SphereSkillItem {
  name: string;
  accent: "violet" | "cyan" | "pink";
}

interface SkillSphereSceneProps {
  skills: SphereSkillItem[];
  reducedMotion: boolean;
  activeSkill: string | null;
  onHoverSkill: (skill: string | null) => void;
}

const ACCENT_NODE_COLORS: Record<SphereSkillItem["accent"], string> = {
  cyan: "#0891B2",
  violet: "#6D28D9",
  pink: "#DB2777",
};

const ACCENT_PILL_CLASSES: Record<
  SphereSkillItem["accent"],
  { idle: string; active: string }
> = {
  cyan: {
    idle: "border-[#0891B2]/35 bg-white/92 text-[#0E7490] shadow-sm hover:border-[#0891B2]",
    active:
      "border-[#0891B2] bg-[#0891B2] text-white shadow-[0_8px_22px_rgba(8,145,178,0.45)] scale-110",
  },
  violet: {
    idle: "border-[#6D28D9]/35 bg-white/92 text-[#5B21B6] shadow-sm hover:border-[#6D28D9]",
    active:
      "border-[#6D28D9] bg-[#6D28D9] text-white shadow-[0_8px_22px_rgba(109,40,217,0.45)] scale-110",
  },
  pink: {
    idle: "border-[#DB2777]/35 bg-white/92 text-[#BE185D] shadow-sm hover:border-[#DB2777]",
    active:
      "border-[#DB2777] bg-[#DB2777] text-white shadow-[0_8px_22px_rgba(219,39,119,0.45)] scale-110",
  },
};

export function SkillSphereScene({
  skills,
  reducedMotion,
  activeSkill,
  onHoverSkill,
}: SkillSphereSceneProps) {
  const sphereGroupRef = useRef<THREE.Group>(null);
  const rotationSpeedRef = useRef(0.22);
  const [isDragging, setIsDragging] = useState(false);

  // Distribute skills evenly across a Fibonacci sphere
  const nodes = useMemo(() => {
    const radius = 2.35;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    return skills.map((skill, index) => {
      const y = 1 - (index / Math.max(skills.length - 1, 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * index;

      const x = Math.cos(theta) * r * radius;
      const z = Math.sin(theta) * r * radius;
      const posY = y * radius;

      return {
        ...skill,
        position: [x, posY, z] as [number, number, number],
        labelPosition: [x * 1.07, posY * 1.07, z * 1.07] as [
          number,
          number,
          number,
        ],
      };
    });
  }, [skills]);

  // Connecting edges between nearby sphere nodes
  const linePositions = useMemo(() => {
    const positions: number[] = [];
    const maxDistSq = 2.05 * 2.05;

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const [ax, ay, az] = nodes[i].position;
        const [bx, by, bz] = nodes[j].position;
        const dx = ax - bx;
        const dy = ay - by;
        const dz = az - bz;
        if (dx * dx + dy * dy + dz * dz < maxDistSq) {
          positions.push(ax, ay, az, bx, by, bz);
        }
      }
    }

    return new Float32Array(positions);
  }, [nodes]);

  useFrame((_, delta) => {
    if (reducedMotion || !sphereGroupRef.current) return;

    const targetSpeed = activeSkill || isDragging ? 0.025 : 0.22;
    rotationSpeedRef.current = THREE.MathUtils.lerp(
      rotationSpeedRef.current,
      targetSpeed,
      0.08
    );

    sphereGroupRef.current.rotation.y += delta * rotationSpeedRef.current;
    sphereGroupRef.current.rotation.x = Math.sin(
      sphereGroupRef.current.rotation.y * 0.5
    ) * 0.12;
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={2.2} color="#22D3EE" />
      <pointLight position={[-4, -3, -2]} intensity={2.0} color="#7C3AED" />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        rotateSpeed={0.65}
        onStart={() => setIsDragging(true)}
        onEnd={() => setIsDragging(false)}
      />

      <group ref={sphereGroupRef}>
        {/* Inner glowing geodesic wireframe core */}
        <mesh>
          <icosahedronGeometry args={[1.45, 2]} />
          <meshBasicMaterial
            color="#6D28D9"
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>

        {/* Equator accent ring */}
        <mesh rotation={[Math.PI / 2.2, 0.25, 0]}>
          <torusGeometry args={[2.35, 0.008, 12, 96]} />
          <meshBasicMaterial color="#0891B2" transparent opacity={0.32} />
        </mesh>

        {/* Connecting lines between neighboring skill nodes */}
        {linePositions.length > 0 && (
          <lineSegments>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[linePositions, 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#6D28D9" transparent opacity={0.28} />
          </lineSegments>
        )}

        {/* Skill nodes + interactive Html badges */}
        {nodes.map((node) => {
          const isHighlighted = activeSkill === node.name;
          const pillStyle = ACCENT_PILL_CLASSES[node.accent];

          return (
            <group key={node.name}>
              <mesh position={node.position} rotation={[0.45, 0.45, 0]}>
                <boxGeometry
                  args={[
                    isHighlighted ? 0.13 : 0.08,
                    isHighlighted ? 0.13 : 0.08,
                    isHighlighted ? 0.13 : 0.08,
                  ]}
                />
                <meshStandardMaterial
                  color={ACCENT_NODE_COLORS[node.accent]}
                  emissive={ACCENT_NODE_COLORS[node.accent]}
                  emissiveIntensity={isHighlighted ? 1.8 : 0.8}
                />
              </mesh>

              <Html
                position={node.labelPosition}
                center
                zIndexRange={[10, 0]}
              >
                <button
                  type="button"
                  onMouseEnter={() => onHoverSkill(node.name)}
                  onMouseLeave={() => onHoverSkill(null)}
                  onFocus={() => onHoverSkill(node.name)}
                  onBlur={() => onHoverSkill(null)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium backdrop-blur-md transition-all duration-200 select-none",
                    isHighlighted ? pillStyle.active : pillStyle.idle
                  )}
                >
                  <TechLogoIcon name={node.name} className="h-3.5 w-3.5 shrink-0" />
                  {node.name}
                </button>
              </Html>
            </group>
          );
        })}
      </group>
    </>
  );
}
