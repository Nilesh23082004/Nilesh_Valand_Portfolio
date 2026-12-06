"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

interface GlobeSceneProps {
  reducedMotion: boolean;
}

function latLonToVector3(
  lat: number,
  lon: number,
  radius: number
): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return [x, y, z];
}

export function GlobeScene({ reducedMotion }: GlobeSceneProps) {
  const globeRef = useRef<THREE.Group>(null);
  const pulseRingRef = useRef<THREE.Mesh>(null);

  const radius = 1.95;

  // Ahmedabad, India coordinates: 23.0225° N, 72.5714° E
  const ahmedabadPos = useMemo(
    () => latLonToVector3(23.0225, 72.5714, radius + 0.03),
    [radius]
  );

  // Subtle surface point lattice for depth
  const globePoints = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;

      positions[i * 3] = Math.cos(theta) * r * (radius + 0.01);
      positions[i * 3 + 1] = y * (radius + 0.01);
      positions[i * 3 + 2] = Math.sin(theta) * r * (radius + 0.01);
    }
    return positions;
  }, [radius]);

  // Orient ring perpendicular to Ahmedabad surface normal
  const markerQuaternion = useMemo(() => {
    const normal = new THREE.Vector3(...ahmedabadPos).normalize();
    const quat = new THREE.Quaternion();
    quat.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
    return quat;
  }, [ahmedabadPos]);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const elapsed = state.clock.getElapsedTime();

    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.14;
    }

    if (pulseRingRef.current) {
      const scale = 1 + 0.55 * ((elapsed * 0.85) % 1);
      pulseRingRef.current.scale.set(scale, scale, 1);
      const mat = pulseRingRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.85 * (1 - ((elapsed * 0.85) % 1));
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 3, 4]} intensity={2.0} color="#22D3EE" />
      <pointLight position={[-4, -3, -2]} intensity={1.8} color="#7C3AED" />

      {/* Initial rotation brings 72.57° E (Ahmedabad) toward the front */}
      <group ref={globeRef} rotation={[0.18, -2.65, 0.08]}>
        {/* Warm translucent sand core */}
        <mesh>
          <sphereGeometry args={[radius - 0.02, 32, 32]} />
          <meshStandardMaterial
            color="#E8E1D5"
            roughness={0.85}
            metalness={0.05}
            transparent
            opacity={0.78}
          />
        </mesh>

        {/* Wireframe latitude/longitude mesh */}
        <mesh>
          <sphereGeometry args={[radius, 24, 18]} />
          <meshBasicMaterial
            color="#6D28D9"
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>

        {/* Equator & meridian accent rings */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius + 0.16, 0.008, 12, 96]} />
          <meshBasicMaterial color="#0891B2" transparent opacity={0.35} />
        </mesh>

        {/* Dotted point field */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[globePoints, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.032}
            color="#0891B2"
            transparent
            opacity={0.65}
            sizeAttenuation
            depthWrite={false}
          />
        </points>

        {/* Glowing Ahmedabad Marker */}
        <group position={ahmedabadPos}>
          <mesh>
            <sphereGeometry args={[0.065, 16, 16]} />
            <meshStandardMaterial
              color="#0891B2"
              emissive="#0891B2"
              emissiveIntensity={1.6}
            />
          </mesh>

          <mesh ref={pulseRingRef} quaternion={markerQuaternion}>
            <ringGeometry args={[0.085, 0.115, 32]} />
            <meshBasicMaterial
              color="#DB2777"
              side={THREE.DoubleSide}
              transparent
              opacity={0.8}
            />
          </mesh>

          <Html position={[0, 0.16, 0]} center zIndexRange={[10, 0]}>
            <div className="pointer-events-none whitespace-nowrap rounded-lg border border-[#0891B2]/45 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0E7490] shadow-md backdrop-blur-md">
              Ahmedabad, India
            </div>
          </Html>
        </group>
      </group>
    </>
  );
}
