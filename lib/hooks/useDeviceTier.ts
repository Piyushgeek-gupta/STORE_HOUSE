"use client";

import { useEffect, useState } from "react";

/**
 * Performance tier for gating 3D scene complexity. Built first per
 * docs/architecture.md — every scene component must accept and respect this.
 */
export type DeviceTier = "high" | "medium" | "low";

export interface UseDeviceTierResult {
  /** null until the client-side probe has run (avoids SSR/CSR mismatch). */
  tier: DeviceTier | null;
  isReady: boolean;
}

const LOW_END_RENDERER_PATTERNS = [
  /swiftshader/i,
  /software/i,
  /llvmpipe/i,
  /microsoft basic render/i,
  /mali-4/i,
  /mali-t/i,
  /adreno\s?(2|3)\d\d/i,
  /powervr sgx/i,
];

const HIGH_END_RENDERER_PATTERNS = [
  /apple m[1-9]/i,
  /apple gpu/i,
  /nvidia/i,
  /geforce/i,
  /radeon (rx|pro)/i,
  /adreno\s?(6|7)\d\d/i,
  /mali-g7/i,
  /mali-g8/i,
];

function getRendererInfo(): string | null {
  if (typeof document === "undefined") return null;

  try {
    const canvas = document.createElement("canvas");
    const gl =
      (canvas.getContext("webgl2") as WebGLRenderingContext | null) ??
      (canvas.getContext("webgl") as WebGLRenderingContext | null) ??
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);

    if (!gl) return null;

    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = debugInfo
      ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
      : gl.getParameter(gl.RENDERER);

    return typeof renderer === "string" ? renderer : null;
  } catch {
    return null;
  }
}

function computeTier(): DeviceTier {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Reduced-motion preference wins outright — no 3D, no exceptions.
  if (prefersReducedMotion) return "low";

  const renderer = getRendererInfo();

  // No WebGL support at all: fall back to video/static tier immediately.
  if (renderer === null) return "low";

  if (LOW_END_RENDERER_PATTERNS.some((pattern) => pattern.test(renderer))) {
    return "low";
  }

  const cores = navigator.hardwareConcurrency ?? 4;
  const isHighEndRenderer = HIGH_END_RENDERER_PATTERNS.some((pattern) =>
    pattern.test(renderer)
  );

  if (cores <= 3) return "low";
  if (isHighEndRenderer && cores >= 6) return "high";
  if (cores <= 5) return "medium";

  return isHighEndRenderer ? "high" : "medium";
}

export function useDeviceTier(): UseDeviceTierResult {
  const [tier, setTier] = useState<DeviceTier | null>(null);

  useEffect(() => {
    setTier(computeTier());
  }, []);

  return { tier, isReady: tier !== null };
}
