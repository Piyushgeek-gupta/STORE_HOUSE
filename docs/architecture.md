# Project: Storyhouse — Cinematic Scroll Experience

## Concept
"The Decision Happens Before They Arrive." A 9-scene cinematic scroll
experience for a hospitality psychology brand (Storyhouse). Apple-product-page
quality, restrained near-monochrome palette, heavy/expensive motion —
never flashy, never instant.

## Stack
- Next.js 15 (App Router)
- React Three Fiber + Three.js + Drei
- GSAP (ScrollTrigger + timelines) — primary scroll/scene orchestration
- Lenis — smooth scroll, synced to GSAP ScrollTrigger
- Framer Motion — UI-layer transitions only (buttons, cards, text), NOT 3D
- React Postprocessing — bloom, DOF, vignette, noise
- Tailwind CSS v4 — all styling, zero custom CSS files except globals.css
  for @font-face and CSS variables
- ReactBits — used ONLY for Scenes 4, 7, 8 (see scene notes). Do not use
  its examples' inline styles; restyle every component with Tailwind classes.
- Zustand — global scene/scroll-progress state (lighter than Redux/Context
  for this use case, avoids re-render cascades during scroll)

## Design Tokens (globals.css + tailwind.config)
Colors:
  --bg-void: #0A0A0A
  --bg-card: #111111
  --warm-white: #EDEAE3
  --gold: #B89B6A
  (define as Tailwind theme.extend.colors, not inline hex anywhere)

Typography:
  --font-display: "PP Neue Machina" (headlines only)
  --font-serif: "Canela" (optional accents)
  --font-body: "Neue Montreal" / "Suisse International" fallback stack
  Scale: use clamp() via Tailwind arbitrary values for fluid huge type
  (e.g. text-[clamp(2.5rem,8vw,7rem)])

Motion defaults:
  - Nothing under 0.6s ease
  - Standard easing: power3.out (GSAP) / [0.16, 1, 0.3, 1] (Framer)
  - Every scene transition uses inertia — no hard cuts

## CRITICAL: Performance Tiering
Before writing any scene, implement:
1. A `useDeviceTier()` hook (checks WebGL renderer info + navigator
   hardwareConcurrency + reduced-motion preference) returning 'high' |
   'medium' | 'low'
2. 'low' tier: swap Three.js canvases for pre-rendered video loops or
   static images with CSS parallax. NO exceptions — mobile-heavy heavy
   bloom scenes will drop frames and kill the "premium" feel worse than
   simplifying would.
3. 'medium' tier: keep 3D, drop postprocessing to vignette + light bloom
   only, cap particle counts at ~40% of high-tier.
4. Every scene component must accept and respect this tier — build this
   hook FIRST, before Scene 1.

## Folder Structure

storyhouse/
├── app/
│   ├── layout.tsx                 # Lenis provider, font loading, SmoothScroll wrapper
│   ├── page.tsx                   # Composes all 9 scenes in sequence
│   └── globals.css                # font-face, CSS vars, Tailwind directives only
│
├── components/
│   ├── scenes/
│   │   ├── Scene1-InvisibleChoice/
│   │   │   ├── index.tsx
│   │   │   ├── DiningRoomReveal.tsx      # mouse-reactive R3F canvas
│   │   │   ├── TypeReveal.tsx            # "Great venues don't lose..."
│   │   │   └── AmbientAudio.tsx          # restaurant ambience, muted-by-default
│   │   ├── Scene2-TwoWorlds/
│   │   │   ├── index.tsx
│   │   │   ├── SplitScreenR3F.tsx
│   │   │   ├── DigitalPresenceGrid.tsx   # Maps/IG/TripAdvisor floating tiles
│   │   │   └── WalkAwayVignette.tsx      # the "user left" micro-scene
│   │   ├── Scene3-FourSeconds/
│   │   │   ├── index.tsx
│   │   │   ├── CountdownTimer.tsx        # 4-3-2-1, GSAP-driven, not setInterval
│   │   │   ├── FlashResults.tsx          # rapid-cycling result cards
│   │   │   └── ChoiceMadeAlert.tsx       # red alert-text moment
│   │   ├── Scene4-ChoiceEngineering/
│   │   │   ├── index.tsx
│   │   │   ├── ParticleSystem.tsx        # R3F instanced particles
│   │   │   ├── ConnectionLines.tsx       # particles → glowing network
│   │   │   └── reactbits/                # ReactBits text/glow components used here
│   │   ├── Scene5-StoryhouseScore/
│   │   │   ├── index.tsx
│   │   │   ├── InstrumentPanel.tsx       # "precision instrument" not sci-fi HUD
│   │   │   ├── RadialScoreGauge.tsx      # replaces literal "radar chart" idea
│   │   │   ├── CompetitorCompare.tsx
│   │   │   └── ScoreCalculation.ts       # scroll-tied live-count logic
│   │   ├── Scene6-FiveStageMethod/       # the hero sequence — build last, most complex
│   │   │   ├── index.tsx
│   │   │   ├── PathwayCamera.tsx         # camera travel rig, theatre.js optional
│   │   │   ├── nodes/
│   │   │   │   ├── StoryNode.tsx
│   │   │   │   ├── VisualsNode.tsx
│   │   │   │   ├── PresenceNode.tsx
│   │   │   │   ├── ConversionNode.tsx
│   │   │   │   └── LoyaltyNode.tsx
│   │   │   └── NodeTransition.tsx        # shared "world morph" logic between nodes
│   │   ├── Scene7-Industries/
│   │   │   ├── index.tsx
│   │   │   ├── FloatingCity.tsx          # R3F building cluster
│   │   │   ├── BuildingSelector.tsx      # reactbits hover/select components
│   │   │   └── industryData.ts           # atmosphere/music/copy per industry
│   │   ├── Scene8-Partnerships/
│   │   │   ├── index.tsx
│   │   │   ├── Monolith.tsx              # single reusable monolith component
│   │   │   ├── MonolithGroup.tsx         # arranges 3, handles hover-rise
│   │   │   └── planData.ts               # Foundations/Growth/WholeHouse copy
│   │   └── Scene9-Ending/
│   │       ├── index.tsx
│   │       ├── FadeToBlack.tsx
│   │       └── CTAButton.tsx             # "Run Your Storyhouse Score"
│   │
│   ├── canvas/                    # shared R3F primitives, NOT scene-specific
│   │   ├── CanvasWrapper.tsx       # tier-aware <Canvas> with fallback logic
│   │   ├── PostProcessing.tsx      # bloom/DOF/vignette, tier-gated
│   │   ├── ParticleField.tsx       # reusable instanced particle base
│   │   └── GlassMaterial.tsx       # shared glass/bloom shader material
│   │
│   ├── ui/                        # non-3D UI atoms (Tailwind + Framer Motion only)
│   │   ├── Button.tsx
│   │   ├── EditorialHeading.tsx
│   │   └── ScrollProgress.tsx
│   │
│   └── reactbits/                 # wrapped/restyled ReactBits imports
│       ├── GlowText.tsx            # restyled with Tailwind, used in Scene 4
│       ├── HoverCard.tsx           # used in Scene 7 building selector
│       └── SpotlightCard.tsx       # used in Scene 8 monoliths
│
├── lib/
│   ├── hooks/
│   │   ├── useDeviceTier.ts        # BUILD FIRST
│   │   ├── useScrollProgress.ts    # Lenis + ScrollTrigger sync
│   │   └── useSceneAudio.ts        # per-scene ambient sound, respects mute state
│   ├── gsap/
│   │   ├── scrollTriggerConfig.ts  # shared ScrollTrigger defaults
│   │   └── sceneTimelines.ts       # exported GSAP timeline factories per scene
│   ├── store/
│   │   └── useExperienceStore.ts   # Zustand: current scene, audio state, tier
│   └── constants/
│       ├── colors.ts
│       ├── copy.ts                 # ALL scene text, centralized (easy client edits)
│       └── timing.ts               # scene durations, transition lengths
│
├── public/
│   ├── audio/                     # ambient restaurant sound, muted by default
│   ├── models/                    # any .glb assets
│   └── video/                     # low-tier fallback loops per scene
│
└── styles/
    └── fonts.ts                    # next/font local font definitions

## Build Order (do NOT build scenes 1→9 linearly)
1. app/layout.tsx + Lenis/ScrollTrigger sync + useDeviceTier hook
2. lib/store + lib/constants (copy.ts especially — get all text nailed down)
3. components/canvas/ shared primitives (CanvasWrapper, PostProcessing,
   ParticleField) — every scene depends on these
4. components/ui/ atoms
5. Scene 1 (simplest, establishes the "reveal" pattern reused later)
6. Scene 3 (self-contained, high impact, good to demo early)
7. Scene 2, Scene 9 (bookend scenes)
8. Scene 4, 5 (medium complexity, ReactBits integration)
9. Scene 7, 8 (reuse patterns from 4/5)
10. Scene 6 LAST — it's the most complex and should reuse camera/transition
    patterns proven out in every earlier scene

## Non-negotiables
- Every 3D scene must render a non-3D fallback for prefers-reduced-motion
- No inline style={{}} — Tailwind only, arbitrary values where needed
- No hardcoded hex colors outside tailwind.config.ts
- All scene copy lives in lib/constants/copy.ts, not hardcoded in components
- Ambient audio starts muted; require explicit user unmute action (autoplay
  audio is both bad UX and blocked by most browsers anyway)