/**
 * All scene copy, centralized per docs/architecture.md ("easy client edits").
 * PLACEHOLDER TEXT — not final. Structure and typing are the point right now.
 */

export const SCENE_IDS = [
  "invisible-choice",
  "two-worlds",
  "four-seconds",
  "choice-engineering",
  "storyhouse-score",
  "five-stage-method",
  "industries",
  "partnerships",
  "ending",
] as const;

export type SceneId = (typeof SCENE_IDS)[number];

export interface SceneCopyBase {
  eyebrow?: string;
  headline: string;
  subhead?: string;
  body?: string;
}

export interface StageNodeCopy {
  id: "story" | "visuals" | "presence" | "conversion" | "loyalty";
  title: string;
  description: string;
}

export interface IndustryCopy {
  id: string;
  name: string;
  description: string;
}

export interface PartnershipPlanCopy {
  id: "foundations" | "growth" | "whole-house";
  name: string;
  description: string;
  priceLabel: string;
}

export interface SceneCopyMap {
  "invisible-choice": SceneCopyBase & { typeReveal: string };
  "two-worlds": SceneCopyBase & { walkAwayLine: string };
  "four-seconds": SceneCopyBase & { countdownLabel: string; alertText: string };
  "choice-engineering": SceneCopyBase;
  "storyhouse-score": SceneCopyBase & { scoreLabel: string };
  "five-stage-method": SceneCopyBase & { nodes: StageNodeCopy[] };
  industries: SceneCopyBase & { items: IndustryCopy[] };
  partnerships: SceneCopyBase & { plans: PartnershipPlanCopy[] };
  ending: SceneCopyBase & { ctaLabel: string };
}

export const copy: SceneCopyMap = {
  "invisible-choice": {
    eyebrow: "01 — The Invisible Choice",
    headline: "The Decision Happens Before They Arrive.",
    subhead: "Placeholder subhead — refine later.",
    typeReveal: "Great venues don't lose because of bad food or service.",
  },
  "two-worlds": {
    eyebrow: "02 — Two Worlds",
    headline: "There's the venue you built. And the one they find.",
    body: "Placeholder body copy describing the gap between the physical space and its digital presence (Maps, Instagram, TripAdvisor).",
    walkAwayLine: "They never called. They just... left.",
  },
  "four-seconds": {
    eyebrow: "03 — Four Seconds",
    headline: "Four seconds. That's the whole pitch.",
    body: "Placeholder body copy about how fast the digital decision gets made.",
    countdownLabel: "The countdown to a decision",
    alertText: "Choice made.",
  },
  "choice-engineering": {
    eyebrow: "04 — Choice Engineering",
    headline: "Every choice is engineered. Most venues just don't engineer it.",
    body: "Placeholder body copy about the psychology behind instant-choice venues.",
  },
  "storyhouse-score": {
    eyebrow: "05 — The Storyhouse Score",
    headline: "A precision instrument, not a vanity metric.",
    body: "Placeholder body copy introducing the Storyhouse Score and competitor comparison.",
    scoreLabel: "Your Storyhouse Score",
  },
  "five-stage-method": {
    eyebrow: "06 — The Five-Stage Method",
    headline: "Five stages. One system.",
    body: "Placeholder intro copy for the hero sequence.",
    nodes: [
      {
        id: "story",
        title: "Story",
        description: "Placeholder description for the Story stage.",
      },
      {
        id: "visuals",
        title: "Visuals",
        description: "Placeholder description for the Visuals stage.",
      },
      {
        id: "presence",
        title: "Presence",
        description: "Placeholder description for the Presence stage.",
      },
      {
        id: "conversion",
        title: "Conversion",
        description: "Placeholder description for the Conversion stage.",
      },
      {
        id: "loyalty",
        title: "Loyalty",
        description: "Placeholder description for the Loyalty stage.",
      },
    ],
  },
  industries: {
    eyebrow: "07 — Industries",
    headline: "Built for hospitality. Proven across it.",
    body: "Placeholder intro copy for the industries scene.",
    items: [
      {
        id: "restaurants",
        name: "Restaurants",
        description: "Placeholder description.",
      },
      {
        id: "hotels",
        name: "Hotels",
        description: "Placeholder description.",
      },
      {
        id: "bars-nightlife",
        name: "Bars & Nightlife",
        description: "Placeholder description.",
      },
      {
        id: "hospitality-groups",
        name: "Hospitality Groups",
        description: "Placeholder description.",
      },
    ],
  },
  partnerships: {
    eyebrow: "08 — Partnerships",
    headline: "Three ways in. One outcome.",
    body: "Placeholder intro copy for the partnerships scene.",
    plans: [
      {
        id: "foundations",
        name: "Foundations",
        description: "Placeholder plan description.",
        priceLabel: "Placeholder price",
      },
      {
        id: "growth",
        name: "Growth",
        description: "Placeholder plan description.",
        priceLabel: "Placeholder price",
      },
      {
        id: "whole-house",
        name: "Whole House",
        description: "Placeholder plan description.",
        priceLabel: "Placeholder price",
      },
    ],
  },
  ending: {
    eyebrow: "09 — Ending",
    headline: "The decision is already being made.",
    body: "Placeholder closing copy.",
    ctaLabel: "Run Your Storyhouse Score",
  },
};
