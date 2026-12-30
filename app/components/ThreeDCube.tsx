"use client";

import React, { useRef } from "react";
import { Canvas, useFrame, ThreeElements } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

function NeuralCore() {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreGroupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.18;
      outerRingRef.current.rotation.x = Math.sin(t * 0.3) * 0.35 + 0.6;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y = -t * 0.25;
      innerRingRef.current.rotation.x = Math.cos(t * 0.25) * 0.4 - 0.5;
    }
    if (coreGroupRef.current) {
      coreGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        coreGroupRef.current.rotation.y,
        state.pointer.x * 0.45,
        0.05
      );
      coreGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        coreGroupRef.current.rotation.x,
        -state.pointer.y * 0.35,
        0.05
      );
    }
  });

  return (
    <group ref={coreGroupRef}>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
        {/* Morphing Liquid-Metal AI Core */}
        <mesh scale={1.35}>
          <icosahedronGeometry args={[1, 32]} />
          <MeshDistortMaterial
            color="#0B1221"
            emissive="#00E5FF"
            emissiveIntensity={0.35}
            roughness={0.18}
            metalness={0.88}
            distort={0.38}
            speed={2.2}
          />
        </mesh>

        {/* Wireframe Geodesic Cage */}
        <mesh scale={1.68}>
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial
            color="#00E5FF"
            wireframe
            transparent
            opacity={0.14}
          />
        </mesh>
      </Float>

      {/* Orbital Ring 1 */}
      <mesh ref={outerRingRef} scale={2.25}>
        <torusGeometry args={[1, 0.008, 16, 120]} />
        <meshBasicMaterial color="#00E5FF" transparent opacity={0.45} />
      </mesh>

      {/* Orbital Ring 2 */}
      <mesh ref={innerRingRef} scale={1.95}>
        <torusGeometry args={[1, 0.006, 16, 100]} />
        <meshBasicMaterial color="#818CF8" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

export default function ThreeDCube() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.2], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.8} color="#00E5FF" />
      <pointLight position={[-5, -4, 3]} intensity={1.4} color="#4F46E5" />
      <NeuralCore />
      <Sparkles
        count={60}
        scale={6}
        size={1.4}
        speed={0.35}
        opacity={0.45}
        color="#00E5FF"
      />
    </Canvas>
  );
}
