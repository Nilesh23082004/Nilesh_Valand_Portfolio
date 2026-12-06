"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import {
  EffectComposer,
  Bloom,
  ChromaticAberration,
} from "@react-three/postprocessing";
import * as THREE from "three";

interface NeuralCoreSceneProps {
  reducedMotion: boolean;
  isMobile: boolean;
}

// Deterministic pseudo-random generator for stable SSR/client particle layouts
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function NeuralCoreScene({
  reducedMotion,
  isMobile,
}: NeuralCoreSceneProps) {
  const coreGroupRef = useRef<THREE.Group>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);
  const galaxyGroupRef = useRef<THREE.Group>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const { pointer } = useThree();

  const particleCount = isMobile ? 1200 : 3200;
  const neuralNodeCount = isMobile ? 110 : 220;

  const chromaticOffset = useMemo(
    () => new THREE.Vector2(0.0007, 0.0007),
    []
  );

  // Generate 3000+ galaxy/neural particles + neural network connecting lines
  const { transforms, instanceColors, linePositions, lineColors } = useMemo(() => {
    const posArray = new Float32Array(particleCount * 3);
    const scaleArray = new Float32Array(particleCount);
    const colArray = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color("#6D28D9"),
      new THREE.Color("#0891B2"),
      new THREE.Color("#DB2777"),
      new THREE.Color("#92400E"),
    ];

    const branches = 3;
    const maxRadius = isMobile ? 7.5 : 10.5;

    for (let i = 0; i < particleCount; i++) {
      const r1 = seededRandom(i + 1);
      const r2 = seededRandom(i + 10007);
      const r3 = seededRandom(i + 20011);
      const r4 = seededRandom(i + 30013);

      const radius = 1.6 + Math.pow(r1, 0.85) * maxRadius;
      const branchAngle = ((i % branches) / branches) * Math.PI * 2;
      const spinAngle = radius * 0.42;
      const angle = branchAngle + spinAngle + (r2 - 0.5) * 1.15;

      const spreadY = (r3 - 0.5) * (1.4 + radius * 0.28);
      const x = Math.cos(angle) * radius;
      const y = spreadY;
      const z = Math.sin(angle) * radius - 1.5;

      posArray[i * 3] = x;
      posArray[i * 3 + 1] = y;
      posArray[i * 3 + 2] = z;

      scaleArray[i] = 0.015 + r4 * 0.032;

      const color = palette[i % palette.length];
      colArray[i * 3] = color.r;
      colArray[i * 3 + 1] = color.g;
      colArray[i * 3 + 2] = color.b;
    }

    // Build neural-network connecting lines between nearby hub points
    const lines: number[] = [];
    const lColors: number[] = [];
    const stride = Math.max(1, Math.floor(particleCount / neuralNodeCount));
    const maxDistSq = isMobile ? 2.4 * 2.4 : 2.1 * 2.1;

    const cViolet = new THREE.Color("#6D28D9");
    const cCyan = new THREE.Color("#0891B2");

    for (let a = 0; a < particleCount; a += stride) {
      const ax = posArray[a * 3];
      const ay = posArray[a * 3 + 1];
      const az = posArray[a * 3 + 2];
      let connections = 0;

      for (let b = a + stride; b < particleCount && connections < 3; b += stride) {
        const bx = posArray[b * 3];
        const by = posArray[b * 3 + 1];
        const bz = posArray[b * 3 + 2];

        const dx = ax - bx;
        const dy = ay - by;
        const dz = az - bz;
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq > 0.25 && distSq < maxDistSq) {
          lines.push(ax, ay, az, bx, by, bz);
          lColors.push(
            cViolet.r,
            cViolet.g,
            cViolet.b,
            cCyan.r,
            cCyan.g,
            cCyan.b
          );
          connections++;
        }
      }
    }

    return {
      transforms: { posArray, scaleArray },
      instanceColors: colArray,
      linePositions: new Float32Array(lines),
      lineColors: new Float32Array(lColors),
    };
  }, [particleCount, neuralNodeCount, isMobile]);

  // Populate InstancedMesh once whenever particleCount updates
  useLayoutEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    for (let i = 0; i < particleCount; i++) {
      dummy.position.set(
        transforms.posArray[i * 3],
        transforms.posArray[i * 3 + 1],
        transforms.posArray[i * 3 + 2]
      );
      const s = transforms.scaleArray[i];
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      color.setRGB(
        instanceColors[i * 3],
        instanceColors[i * 3 + 1],
        instanceColors[i * 3 + 2]
      );
      mesh.setColorAt(i, color);
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [particleCount, transforms, instanceColors]);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const elapsed = state.clock.getElapsedTime();

    // Mouse-reactive parallax on distorted icosahedron core
    if (coreGroupRef.current) {
      const baseX = isMobile ? 0 : 2.15;
      const baseY = isMobile ? 0.55 : 0.05;
      const targetX = baseX + pointer.x * 0.45;
      const targetY = baseY + pointer.y * 0.35;

      coreGroupRef.current.position.x = THREE.MathUtils.lerp(
        coreGroupRef.current.position.x,
        targetX,
        0.045
      );
      coreGroupRef.current.position.y = THREE.MathUtils.lerp(
        coreGroupRef.current.position.y,
        targetY,
        0.045
      );
      coreGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        coreGroupRef.current.rotation.y,
        pointer.x * 0.4 + elapsed * 0.14,
        0.04
      );
      coreGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        coreGroupRef.current.rotation.x,
        -pointer.y * 0.3,
        0.04
      );
    }

    if (wireframeRef.current) {
      wireframeRef.current.rotation.y -= delta * 0.12;
      wireframeRef.current.rotation.z += delta * 0.07;
    }

    // Slow-rotating galaxy / neural-network mesh
    if (galaxyGroupRef.current) {
      galaxyGroupRef.current.rotation.y += delta * 0.032;
      galaxyGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        galaxyGroupRef.current.rotation.x,
        0.22 + pointer.y * 0.08,
        0.03
      );
      galaxyGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        galaxyGroupRef.current.rotation.z,
        -pointer.x * 0.06,
        0.03
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 4, 4]} intensity={1.8} color="#22D3EE" />
      <pointLight position={[3.5, 1.5, 2.5]} intensity={3.2} color="#22D3EE" />
      <pointLight position={[-3.5, -2.5, 2]} intensity={3.0} color="#7C3AED" />
      <pointLight position={[0, -3.5, -2]} intensity={1.6} color="#F472B6" />

      {/* Distorted glowing icosahedron/sphere reacting to mouse parallax */}
      <group
        ref={coreGroupRef}
        position={isMobile ? [0, 0.55, -0.8] : [2.15, 0.05, 0]}
      >
        <Float
          speed={reducedMotion ? 0 : 1.6}
          rotationIntensity={reducedMotion ? 0 : 0.25}
          floatIntensity={reducedMotion ? 0 : 0.45}
        >
          <mesh scale={isMobile ? 1.15 : 1.55}>
            <icosahedronGeometry args={[1, 8]} />
            <MeshDistortMaterial
              color="#6D28D9"
              emissive="#0E7490"
              emissiveIntensity={0.45}
              roughness={0.22}
              metalness={0.68}
              distort={0.36}
              speed={reducedMotion ? 0 : 2.1}
              transparent
              opacity={0.92}
            />
          </mesh>

          {/* Outer cyan wireframe energy shell */}
          <mesh ref={wireframeRef} scale={isMobile ? 1.48 : 1.98}>
            <icosahedronGeometry args={[1, 2]} />
            <meshBasicMaterial
              color="#0891B2"
              wireframe
              transparent
              opacity={0.34}
            />
          </mesh>
        </Float>
      </group>

      {/* Slow-rotating 3000+ instanced galaxy + neural network connecting lines */}
      <group ref={galaxyGroupRef} rotation={[0.22, 0, 0]}>
        <instancedMesh
          ref={instancedRef}
          args={[undefined, undefined, particleCount]}
          frustumCulled={false}
        >
          <sphereGeometry args={[1, 6, 6]} />
          <meshBasicMaterial toneMapped={false} />
        </instancedMesh>

        {linePositions.length > 0 && (
          <lineSegments frustumCulled={false}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[linePositions, 3]}
              />
              <bufferAttribute
                attach="attributes-color"
                args={[lineColors, 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial
              vertexColors
              transparent
              opacity={0.36}
              depthWrite={false}
            />
          </lineSegments>
        )}
      </group>

      <EffectComposer multisampling={0}>
        <Bloom
          luminanceThreshold={0.82}
          mipmapBlur
          intensity={0.22}
          radius={0.5}
        />
        <ChromaticAberration
          offset={chromaticOffset}
          radialModulation={false}
          modulationOffset={0.15}
        />
      </EffectComposer>
    </>
  );
}
