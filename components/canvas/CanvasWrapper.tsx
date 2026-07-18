"use client";

import { Suspense, type ReactNode } from "react";
import { Canvas, type CanvasProps } from "@react-three/fiber";

import type { DeviceTier } from "@/lib/hooks/useDeviceTier";

export interface CanvasWrapperProps {
  /** null while useDeviceTier() is still probing on first client render. */
  tier: DeviceTier | null;
  children: ReactNode;
  className?: string;
  canvasProps?: Partial<CanvasProps>;
  /** 'low' tier fallback — pre-rendered video loop, preferred over a static image. */
  fallbackVideoSrc?: string;
  /** 'low' tier fallback — used as the video poster, or alone if no video is given. */
  fallbackImageSrc?: string;
  fallbackAlt?: string;
}

/**
 * Tier-aware <Canvas>. 'low' tier never mounts WebGL at all — it renders a
 * video loop or static image instead, per the non-negotiable performance
 * tiering rule in docs/architecture.md (no exceptions, no "lite" 3D fallback).
 */
export function CanvasWrapper({
  tier,
  children,
  className = "",
  canvasProps,
  fallbackVideoSrc,
  fallbackImageSrc,
  fallbackAlt = "",
}: CanvasWrapperProps) {
  // Tier not resolved yet — render an empty placeholder rather than flash
  // 3D content that then gets torn down a frame later.
  if (tier === null) {
    return <div className={className} aria-hidden="true" />;
  }

  if (tier === "low") {
    if (fallbackVideoSrc) {
      return (
        <video
          className={`${className} object-cover`}
          src={fallbackVideoSrc}
          poster={fallbackImageSrc}
          autoPlay
          loop
          muted
          playsInline
        />
      );
    }

    if (fallbackImageSrc) {
      return (
        // eslint-disable-next-line @next/next/no-img-element -- static fallback, not next/image content
        <img
          className={`${className} object-cover`}
          src={fallbackImageSrc}
          alt={fallbackAlt}
        />
      );
    }

    return <div className={className} aria-hidden="true" />;
  }

  return (
    <Canvas
      className={className}
      dpr={tier === "high" ? [1, 2] : 1}
      gl={{ antialias: tier === "high", powerPreference: "high-performance" }}
      {...canvasProps}
    >
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  );
}
