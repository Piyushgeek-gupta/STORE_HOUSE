"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { useExperienceStore } from "@/lib/store/useExperienceStore";

gsap.registerPlugin(ScrollTrigger);

/**
 * Drives Lenis smooth scroll off GSAP's ticker and keeps ScrollTrigger in
 * sync with it, mirroring overall scroll progress into the experience store.
 * Respects prefers-reduced-motion by skipping Lenis entirely and falling
 * back to native scrolling — ScrollTrigger still tracks progress either way.
 */
export function useScrollProgress() {
  const setScrollProgress = useExperienceStore((state) => state.setScrollProgress);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis: Lenis | null = null;
    let onTick: ((time: number) => void) | null = null;

    if (!prefersReducedMotion) {
      lenis = new Lenis({ duration: 1.2, smoothWheel: true });

      onTick = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
      lenis.on("scroll", ScrollTrigger.update);
    }

    const progressTrigger = ScrollTrigger.create({
      start: 0,
      end: () => document.documentElement.scrollHeight - window.innerHeight,
      onUpdate: (self) => setScrollProgress(self.progress),
    });

    return () => {
      progressTrigger.kill();
      if (onTick) gsap.ticker.remove(onTick);
      lenis?.destroy();
    };
  }, [setScrollProgress]);
}
