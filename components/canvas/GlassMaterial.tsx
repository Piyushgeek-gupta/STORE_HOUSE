"use client";

import { MeshTransmissionMaterial } from "@react-three/drei";
import type { ComponentProps } from "react";

import { colors } from "@/lib/constants/colors";

export type GlassMaterialProps = Partial<ComponentProps<typeof MeshTransmissionMaterial>>;

/**
 * Shared glass material — physically-based transmission with a faint gold
 * emissive rim so it catches PostProcessing's bloom pass. Scenes wrap their
 * own mesh geometry around this; it holds no geometry of its own.
 */
export function GlassMaterial({
  color = colors.warmWhite,
  thickness = 0.5,
  roughness = 0.05,
  transmission = 1,
  ior = 1.4,
  chromaticAberration = 0.02,
  emissive = colors.gold,
  emissiveIntensity = 0.08,
  ...props
}: GlassMaterialProps) {
  return (
    <MeshTransmissionMaterial
      color={color}
      thickness={thickness}
      roughness={roughness}
      transmission={transmission}
      ior={ior}
      chromaticAberration={chromaticAberration}
      emissive={emissive}
      emissiveIntensity={emissiveIntensity}
      {...props}
    />
  );
}
