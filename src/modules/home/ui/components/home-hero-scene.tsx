"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Group } from "three";

const productColors = ["#c8ff62", "#8b7cff", "#ff8066", "#ffd166"];

function Showcase({ reduceMotion }: { reduceMotion: boolean }) {
  const showcase = useRef<Group>(null);
  const cards = useMemo(
    () =>
      [
        { position: [-1.15, 0.62, 0.18], rotation: [0.08, 0.38, -0.1] },
        { position: [1.05, 0.72, -0.12], rotation: [-0.06, -0.35, 0.12] },
        { position: [-0.92, -0.78, 0.28], rotation: [0.12, 0.28, 0.08] },
        { position: [0.96, -0.66, 0.12], rotation: [-0.12, -0.25, -0.08] },
      ] as const,
    []
  );

  useFrame((state, delta) => {
    if (!showcase.current || reduceMotion) return;
    showcase.current.rotation.y += delta * 0.08;
    showcase.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.07;
  });

  return (
    <group ref={showcase} rotation={[0.05, -0.18, 0]}>
      <mesh position={[0, 0.05, -0.24]} rotation={[0.1, 0.18, 0]}>
        <boxGeometry args={[1.48, 1.9, 0.18]} />
        <meshPhysicalMaterial
          color="#25271f"
          metalness={0.35}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.12}
        />
      </mesh>

      {cards.map((card, index) => (
        <group
          key={index}
          position={[card.position[0], card.position[1], card.position[2]]}
          rotation={[card.rotation[0], card.rotation[1], card.rotation[2]]}
        >
          <mesh>
            <boxGeometry args={[1.18, 0.78, 0.09]} />
            <meshPhysicalMaterial
              color={productColors[index]}
              metalness={0.08}
              roughness={0.22}
              clearcoat={0.9}
              clearcoatRoughness={0.16}
            />
          </mesh>
          <mesh position={[0, -0.19, 0.051]}>
            <boxGeometry args={[0.72, 0.055, 0.012]} />
            <meshStandardMaterial color="#171812" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.04, 0.052]}>
            <boxGeometry args={[0.86, 0.035, 0.012]} />
            <meshStandardMaterial color="#171812" opacity={0.62} transparent />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 0.05, -0.5]} rotation={[1.58, 0, 0]}>
        <torusGeometry args={[2.15, 0.018, 8, 160]} />
        <meshBasicMaterial color="#c8ff62" opacity={0.38} transparent />
      </mesh>
      <mesh position={[0, 0.05, -0.46]} rotation={[1.58, 0.18, 0]}>
        <torusGeometry args={[1.72, 0.012, 8, 160]} />
        <meshBasicMaterial color="#8b7cff" opacity={0.5} transparent />
      </mesh>
    </group>
  );
}

export default function HomeHeroScene() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 5.6], fov: 38 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={1.8} />
      <directionalLight position={[3, 5, 6]} intensity={3.2} color="#fff8d8" />
      <pointLight position={[-4, -2, 4]} intensity={15} color="#8b7cff" />
      <pointLight position={[4, 2, 3]} intensity={12} color="#c8ff62" />
      <Showcase reduceMotion={reduceMotion} />
    </Canvas>
  );
}
