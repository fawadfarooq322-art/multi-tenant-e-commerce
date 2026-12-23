"use client";

import { useState, useEffect } from "react";
import { Camera, Canvas } from "@react-three/fiber";
import { useSpring, useVelocity, animated } from "framer-motion";
import { useRef } from "react";

interface ProductClickAnimationProps {
  productId: string;
  productName: string;
  onComplete?: () => void;
}

export function ProductClickAnimation({
  productId,
  productName,
  onComplete,
}: ProductClickAnimationProps) {
  const [clicked, setClicked] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      setClicked(true);
      // Trigger the animation
      if (ref.current) {
        ref.current.style.transition = "none";
        ref.current.offsetHeight; // Trigger reflow
        ref.current.style.transition = "";
      }
      onComplete?.();
    };

    if (ref.current) {
      ref.current.addEventListener("click", handleClick);
    }

    return () => {
      if (ref.current) {
        ref.current.removeEventListener("click", handleClick);
      }
    };
  }, [onComplete]);

  return (
    <div
      ref={ref}
      className="relative cursor-pointer overflow-hidden"
      onClick={clicked ? undefined : undefined}
    >
      {/* Product image or placeholder */}
      <div
        className="relative group h-64 w-full bg-gradient-to-br from-[#faf9f7] to-[#e2e0dc] rounded-lg border border-[#e7e5dc]"
      >
        {clicked && (
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity" />
        )}
        {!clicked && (
          <img
            src={`/placeholder-product-${productId}.jpg`}
            alt={productName}
            className="object-cover w-full h-full rounded-lg transition-transform duration-300 group-hover:scale-105"
          />
        }}

        {/* Click effect overlay */}
        {clicked && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.3), transparent 40%)",
            }}
          />
        )}

        {/* Animated border when clicked */}
        {clicked && (
          <div
            className="absolute -inset-2 rounded-lg border-pink-500 opacity-0 transition-opacity duration-500 animate-[border-beat_1s_ease-in-out_onclick]"
          />
        )}
      </div>

      {/* Product info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/60 backdrop-blur-sm text-white">
        <h3 className="font-medium">{productName}</h3>
        <p className="text-sm opacity-90">Tap to view details</p>
      </div>
    </div>
  );
}