"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import type { Group } from "three";

function FloatingArtwork() {
  const artwork = useRef<Group>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduceMotion(preference.matches);

    updatePreference();
    preference.addEventListener("change", updatePreference);

    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useFrame((state, delta) => {
    if (!artwork.current || reduceMotion) return;

    artwork.current.rotation.y += delta * 0.12;
    artwork.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.28) * 0.08;
  });

  return (
    <group ref={artwork}>
      <mesh rotation={[0.16, -0.22, -0.12]}>
        <icosahedronGeometry args={[1.02, 1]} />
        <meshStandardMaterial
          color="#c4f36a"
          flatShading
          metalness={0.06}
          roughness={0.3}
        />
      </mesh>

      <mesh rotation={[0.9, 0.15, 0.45]}>
        <torusGeometry args={[1.48, 0.055, 12, 96]} />
        <meshStandardMaterial
          color="#f28b70"
          metalness={0.15}
          roughness={0.32}
        />
      </mesh>

      <mesh position={[-1.28, 0.8, 0.36]} rotation={[0.35, 0.3, 0.55]}>
        <boxGeometry args={[0.46, 0.46, 0.46]} />
        <meshStandardMaterial
          color="#6269d6"
          metalness={0.18}
          roughness={0.28}
        />
      </mesh>

      <mesh position={[1.14, -0.86, 0.5]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial
          color="#f5c85f"
          metalness={0.12}
          roughness={0.3}
        />
      </mesh>

      <mesh position={[0.85, 1.18, -0.28]} rotation={[0.25, 0.3, -0.2]}>
        <octahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial color="#f28b70" roughness={0.4} />
      </mesh>
    </group>
  );
}

function ArtworkFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative size-[56%] rounded-full bg-[#c4f36a] shadow-[inset_-18px_-22px_40px_rgba(74,95,31,0.2)]">
        <div className="absolute -inset-[18%] rotate-[-28deg] rounded-full border-[10px] border-[#f28b70]" />
        <div className="absolute -right-[22%] top-[4%] size-[25%] rotate-45 rounded-md bg-[#6269d6]" />
      </div>
    </div>
  );
}

export default function HomeHeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 40 }}
      dpr={[1, 1.4]}
      fallback={<ArtworkFallback />}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={1.6} />
      <directionalLight intensity={2.2} position={[3, 4, 5]} />
      <pointLight color="#9b9eff" intensity={18} position={[-3, -2, 2]} />
      <FloatingArtwork />
    </Canvas>
  );
}
