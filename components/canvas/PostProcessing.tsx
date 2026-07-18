"use client";

import { Bloom, DepthOfField, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";

import type { DeviceTier } from "@/lib/hooks/useDeviceTier";

export interface PostProcessingProps {
  tier: DeviceTier | null;
}

/**
 * Tier-gated postprocessing stack. Per docs/architecture.md: 'low' tier
 * never mounts a <Canvas> at all (see CanvasWrapper), so this returns null
 * defensively for 'low'/unresolved tiers rather than assuming a caller
 * already guarded against it. 'medium' gets vignette + light bloom only —
 * no DOF, no noise, no heavy multisampling.
 */
export function PostProcessing({ tier }: PostProcessingProps) {
  if (tier === "low" || tier === null) return null;

  if (tier === "medium") {
    return (
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.3} luminanceThreshold={0.6} mipmapBlur />
        <Vignette eskil={false} offset={0.3} darkness={0.6} />
      </EffectComposer>
    );
  }

  return (
    <EffectComposer multisampling={4}>
      <DepthOfField focusDistance={0.02} focalLength={0.05} bokehScale={3} />
      <Bloom intensity={0.6} luminanceThreshold={0.4} mipmapBlur />
      <Noise opacity={0.03} />
      <Vignette eskil={false} offset={0.35} darkness={0.75} />
    </EffectComposer>
  );
}
