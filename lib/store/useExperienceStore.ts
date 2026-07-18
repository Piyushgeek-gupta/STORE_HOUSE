import { create } from "zustand";

import { SCENE_IDS, type SceneId } from "@/lib/constants/copy";
import type { DeviceTier } from "@/lib/hooks/useDeviceTier";

export interface ExperienceState {
  currentScene: SceneId;
  scrollProgress: number;
  /** Ambient audio starts muted — explicit user action required to unmute. */
  isAudioMuted: boolean;
  deviceTier: DeviceTier | null;

  setCurrentScene: (scene: SceneId) => void;
  setScrollProgress: (progress: number) => void;
  setAudioMuted: (muted: boolean) => void;
  toggleAudioMuted: () => void;
  setDeviceTier: (tier: DeviceTier) => void;
}

export const useExperienceStore = create<ExperienceState>((set) => ({
  currentScene: SCENE_IDS[0],
  scrollProgress: 0,
  isAudioMuted: true,
  deviceTier: null,

  setCurrentScene: (scene) => set({ currentScene: scene }),
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  setAudioMuted: (muted) => set({ isAudioMuted: muted }),
  toggleAudioMuted: () =>
    set((state) => ({ isAudioMuted: !state.isAudioMuted })),
  setDeviceTier: (tier) => set({ deviceTier: tier }),
}));
