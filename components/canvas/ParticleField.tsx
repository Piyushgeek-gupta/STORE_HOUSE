"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Points } from "three";

import { colors } from "@/lib/constants/colors";
import type { DeviceTier } from "@/lib/hooks/useDeviceTier";

export interface ParticleFieldProps {
  tier: DeviceTier | null;
  /** Particle count at 'high' tier — 'medium' gets ~40% of this, per architecture.md. */
  baseCount?: number;
  radius?: number;
  color?: string;
  size?: number;
  /** Radians per second of ambient rotation. */
  speed?: number;
}

const MEDIUM_TIER_MULTIPLIER = 0.4;

/**
 * Reusable instanced particle base, scattered through a sphere volume. 'low'
 * tier never renders this (CanvasWrapper swaps the whole canvas out), but it
 * guards defensively anyway since scene components import it directly.
 */
export function ParticleField({
  tier,
  baseCount = 2000,
  radius = 4,
  color = colors.gold,
  size = 0.02,
  speed = 0.02,
}: ParticleFieldProps) {
  const pointsRef = useRef<Points>(null);

  const count =
    tier === "medium" ? Math.round(baseCount * MEDIUM_TIER_MULTIPLIER) : baseCount;

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const r = radius * Math.cbrt(Math.random());
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      array[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      array[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      array[i * 3 + 2] = r * Math.cos(phi);
    }

    return array;
  }, [count, radius]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * speed;
  });

  if (tier === "low" || tier === null) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={size}
        sizeAttenuation
        transparent
        opacity={0.8}
        depthWrite={false}
      />
    </points>
  );
}
