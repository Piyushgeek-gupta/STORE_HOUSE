"use client";

import type { ReactNode } from "react";

import { useScrollProgress } from "@/lib/hooks/useScrollProgress";

/**
 * Thin client boundary so app/layout.tsx can stay a Server Component (it
 * needs to export `metadata`) while still wiring up Lenis + ScrollTrigger.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useScrollProgress();

  return <>{children}</>;
}
