## Scene Direction

General rule: every "Transition Out" must be a CONTINUOUS element carried
from one scene into the next (a color, a shape, a particle, a sound fading)
— never a hard cut or fade-to-black-and-back unless explicitly noted
(Scene 1 open and Scene 9 close are the only sanctioned black holds).

---

### Scene 1 — The Invisible Choice
**Duration:** ~8-10s initial load + scroll-locked until first interaction
**Trigger:** page load (not scroll — this is the only scene that plays
before scrolling is even possible)

Beats:
1. 0.0s — Full black. Ambient restaurant room-tone fades in (empty room,
   not a full crowd — just HVAC hum, a distant clink, silence-heavy)
2. 0.5s–3s — On mousemove, a radial gradient "torch" follows the cursor,
   dimly revealing fragments of a dining room (a table edge, a chair back,
   a warm light fixture) — never the whole room at once, always partial
3. 3s — Once ~60% of the room has been "revealed" by cursor movement OR
   after 6s idle (whichever first), the revealed fragments dissolve into
   grain/noise and vanish
4. 3.5s — Text fades in, centered, huge: "Great venues don't lose to
   better venues." — hold 1.8s
5. 5.3s — That line dissolves upward (not fades — actually translates up
   and out, like it's being pulled off-screen), replaced by:
   "They lose to better-understood ones." — hold 2s, gold color on
   "better-understood"
6. 7.3s — Background behind the text begins populating with faint,
   out-of-focus floating rectangles (search result card silhouettes,
   no text yet, just shapes) — these are the seed of Scene 2's grid
7. 8.5s — A single small scroll-indicator (chevron or thin line) fades
   in bottom-center — this is the FIRST moment scroll unlocks

Visual state: black+empty room fragments → text-only → text dissolving
into floating rectangle silhouettes

Audio: room-tone ambient, fades to ~20% volume by beat 6, carries into
Scene 2 (do not cut — Scene 2 audio should crossfade IN under this)

**Transition Out:** the floating rectangle silhouettes from beat 6 ARE
the left edge of Scene 2's grid — camera/scroll simply continues into
them, they sharpen into the Instagram/Maps/TripAdvisor tiles. No cut.

---

### Scene 2 — The Two Worlds
**Duration:** scroll-driven, ~100-140vh of scroll distance
**Trigger:** scroll continues from Scene 1's rectangle silhouettes

Beats:
1. 0% scroll — Silhouettes from Scene 1 sharpen into a left/right split:
   LEFT = the actual dining room (now fully lit, warm, cinematic —
   this is the SAME room from Scene 1, now revealed in full, not a new
   asset)
   RIGHT = grid of floating tiles: Google Maps pin, Instagram grid,
   TripAdvisor stars, Booking.com button, a review snippet, a menu photo
2. 0–40% scroll — Both sides equal width, both slowly breathing/floating
   (subtle scale pulse, 4s cycle, offset so they don't sync — avoids
   looking mechanical)
3. 40–70% scroll — Right side tiles begin growing in scale AND the
   left/right split boundary itself moves leftward (not just right side
   "growing," the divider physically slides) — left room compresses
   toward ~30% width
4. 70–85% scroll — One additional beat: a single ghosted human silhouette
   (simple, abstract, not photorealistic — think a soft-edged shadow
   figure) appears near the LEFT room, pauses, then turns and walks out
   of frame. This is "the user walked away" moment from your brief.
   Timed with a single low sub-bass hit, no other sound.
5. 85–100% scroll — Left room fades to near-invisible (opacity ~8%,
   still faintly present as a ghost — do not fully remove it, the room
   should feel like it's still THERE, just eclipsed). Right-side tiles
   now occupy ~90% of frame.

Visual state: 50/50 split → right side dominant, left side ghosted,
one silhouette exits

Audio: room-tone continues fading (near-silent by 85%), a soft digital
"tile appear" chime layer begins building under the right-side growth
(very subtle, textural, not literal UI sounds)

**Transition Out:** the right-side tile grid, now filling ~90% of frame,
freezes — this frozen grid IS the "everything" that gets flash-cycled in
Scene 3. No new assets load; Scene 3 reuses these exact tile components.

---

### Scene 3 — Four Seconds
**Duration:** ~6-7s, scroll-LOCKED during the countdown itself (this is
the one scene that should pin/trap scroll — the countdown must play at
its own pace, not user-scroll pace, or the tension breaks)
**Trigger:** scroll reaches the pin point from Scene 2's frozen grid

Beats:
1. 0s — The frozen tile grid from Scene 2 suddenly freezes HARDER —
   subtle chromatic aberration / freeze-frame shutter effect, everything
   stops breathing
2. 0.2s — Giant countdown number "4" appears, center, massive, semi-
   transparent so tiles are still visible behind it
3. 0.2–1s — During this second, tiles behind the "4" cycle rapidly:
   Google result → Instagram post → photo → review → menu → booking
   button (6 items in ~800ms, so ~130ms per item — fast enough to feel
   subliminal, not readable)
4. 1s — "4" hard-cuts to "3" (no easing here — the ONE place in the
   whole site where a hard cut is correct, because it's mimicking a
   ticking clock, not a cinematic move). Tile-cycling continues underneath.
5. 2s → "2", 3s → "1", tile cycling continuing throughout, same rhythm
6. 4s — "1" cuts to nothing. Half-second of complete stillness — no
   number, tiles frozen mid-cycle, silence.
7. 4.5s — Text stamps in (not fades — stamps, like a rubber stamp hit,
   slight overshoot bounce): "Choice is made." in a muted red/alert tone
   (use a desaturated red, not alarm-red — keep it in the site's
   restrained palette family, maybe a dusty brick-red rather than pure
   #FF0000)
8. 5.5s — Smaller text beneath, warm-white, slower fade-in: "The visitor
   never clicked anything." — hold 1.5s
9. 7s — Everything (numbers, tiles, text) simultaneously contracts
   toward center point and shrinks to a single point of light

Audio: a soft single tone/tick per number change (not a loud beep —
think a soft mallet hit, low in the mix), silence during beat 6, a
low sub-drone under the "Choice is made" stamp

**Transition Out:** the single point of light beat 9 collapses to IS
the first particle of Scene 4's particle system — scroll unlocks the
moment that point appears, and continued scroll causes it to multiply
into the full particle field.

---

### Scene 4 — Choice Engineering
**Duration:** scroll-driven, ~150vh
**Trigger:** the single light-point from Scene 3 multiplies on scroll

Beats:
1. 0% — Single point → on scroll, multiplies to ~40-60 floating particles
   (tier-gated count), each subtly labeled on hover only (Photo, Review,
   Brand, Website, Menu, Google, Email, Booking) — labels use ReactBits
   glow-text component, restyled
2. 0–50% scroll — Particles drift independently, no connections yet,
   camera slowly orbits/pushes in
3. 50–90% scroll — Thin glowing connection lines begin drawing between
   particles, starting from the ones nearest camera center outward
   (not random order — center-out, so it reads as "assembling")
4. 90–100% — All particles now connected into one coherent glowing
   network/lattice shape. Voiceover-style text overlays (large, but not
   blocking the lattice — positioned in negative space): "Choice isn't
   luck." (hold) → "It's engineered." (hold)

Audio: a rising, textural pad that thickens as connections draw,
resolving to a single sustained chord when the lattice completes

**Transition Out:** the completed lattice shape slowly reorganizes —
individual particle-clusters within it separate and reform into the
score-gauge shape of Scene 5 (i.e., the same particles literally become
the instrument panel dial — reuse geometry/instancing, don't reload new
assets)

---

### Scene 5 — Storyhouse Score™
**Duration:** scroll-driven, ~120vh
**Trigger:** particle lattice reforms into instrument panel from Scene 4

Beats:
1. 0% — Particles settle into a precision-instrument dial (per the
   earlier revision — think watch complication / VU meter, not sci-fi
   HUD). Needle/indicators at zero.
2. 0–60% scroll — As user scrolls, the score number counts up (tied to
   scroll position, not time — so user controls the pace), needle sweeps
   correspondingly, secondary small gauges (visuals score, presence
   score, conversion score) fill in sequence, staggered ~150ms apart
3. 60–85% — A second, dimmer/ghosted dial appears beside the main one —
   the "competitor" comparison — sweeping to a visibly lower score
4. 85–100% — Both dials' needles hold, a thin gold line connects/
   highlights the GAP between the two scores specifically (this gap IS
   the sales point — don't let it get visually lost)

Audio: mechanical-precision ticks as the needle sweeps (like a real
gauge, not digital blips), a soft resonant hum under the final hold

**Transition Out:** the main dial (not the competitor ghost dial, which
fades out here permanently) shrinks and becomes the first node — "Story"
— of Scene 6's pathway. The dial's outer ring becomes the node's glow ring.

---

### Scene 6 — The Five Stage Method (HERO SEQUENCE)
**Duration:** longest scene, scroll-driven, ~400-500vh (this should take
roughly as long to scroll through as scenes 2-5 combined — it's the hero)
**Trigger:** shrunk dial from Scene 5 becomes Node 1

Beats — this is a camera-travel sequence, so beats are organized by
NODE rather than by time:

**Node 1 — Story (0-20% of scene scroll range):**
Camera sits at the shrunk dial-turned-node. Node pulses once, then
floating typography words appear and orbit it: "Story," "Identity,"
"Voice" — words that were the "Story Particles" concept from your
brief. Words slowly assemble into a coherent short phrase (e.g. the
venue's own tagline forming letter by letter) then the node brightens.
Camera begins traveling toward Node 2 — a visible glowing PATH (thin
line, gold, low-opacity) extends ahead showing where camera is headed.

**Node 2 — Visuals (20-40%):**
Camera arrives, node "opens" — around it, photos begin appearing
(fanned out, like cards being dealt), then one photo triggers first —
it starts subtly playing as a video loop (lighting shifts within the
still, e.g. a candle flicker or steam rising) — this is the "lighting
changes, videos begin playing" moment. Node brightens, path extends to
Node 3.

**Node 3 — Presence (40-60%):**
Camera arrives. This node should visually ECHO Scene 2's split-screen
grid (same tile assets, reused, not reinvented) but now compressed into
orbit around the node — Maps pin, Instagram grid, search results all
lighting up in sequence around the node, each with a brief bright pulse.
Node brightens, path extends to Node 4.

**Node 4 — Conversion (60-80%):**
Camera arrives. A rough wireframe box appears (literal wireframe
aesthetic — thin lines, unstyled) and over ~2s of scroll, MORPHS into a
styled button/interface (the wireframe lines thicken, gain the gold/
warm-white palette, a "Book Now" button materializes with a soft press-
down animation on arrival). Node brightens, path extends to Node 5.

**Node 5 — Loyalty (80-100%):**
Camera arrives. A single customer-avatar (simple abstract form, echoing
the silhouette style from Scene 2) duplicates into 3, then 6, then a
ring of avatars orbiting the node — small review-star icons appear
above each. The orbit itself starts connecting back with thin lines to
ALL previous nodes (Story, Visuals, Presence, Conversion) — visually
closing the loop, proving "everything connects" as your brief states.

Audio: one continuous evolving score across the whole scene — NOT five
separate cues — that shifts timbre per node (warmer/acoustic at Story,
brighter at Visuals, digital/glitchy-but-tasteful at Presence, clean/
resolved at Conversion, warm-choral at Loyalty) — this continuity is
what sells "one continuous cinematic shot"

**Transition Out:** the fully-connected 5-node network (now visually a
closed pentagon/star shape with all nodes glowing) pulls back — camera
zooms OUT from the whole network until it's small enough to read as a
single "building" — this building becomes the first building in Scene
7's floating city.

---

### Scene 7 — Industries
**Duration:** scroll-driven, ~150-180vh
**Trigger:** Scene 6's zoomed-out network-building establishes the city

Beats:
1. 0% — The one visible building (from Scene 6) is joined by 6 more
   rising out of darkness one at a time (staggered ~200ms each):
   Restaurants (the one we came from), Hotels, Golf, Spa, Wedding,
   Nightlife, Corporate
2. 0–70% scroll — Camera orbits the small city at a distance, all
   buildings dim/equal
3. Hover interaction (not scroll-tied — this is the one interactive-
   on-hover moment): hovering a building brightens it, dims others,
   camera subtly leans toward it, ambient audio crossfades to that
   industry's mood (e.g. Spa = slower/airier pad, Nightlife = deeper
   bass pulse) — use ReactBits hover-card component here, restyled
4. Click/select: camera FLIES to that building (fast, deliberate push-
   in, ~1.2s), building interior briefly visualizes (a single
   representative image/scene for that industry), then a "back to city"
   affordance appears

Visual state: dark city → 7 lit buildings → single building focus on
interaction

Audio: base ambient city-hum, crossfades per hover per building type

**Transition Out:** after any building interaction (or after ~8s of no
interaction, as a scroll-continues default), camera pulls back UP and
OUT from the whole city — the city recedes below into a small glowing
cluster, which becomes the base of the first monolith in Scene 8

---

### Scene 8 — Partnerships
**Duration:** scroll-driven, ~100vh + hover interactions
**Trigger:** receded city-cluster becomes monolith base

Beats:
1. 0% — Three monoliths rise from the glowing cluster, staggered:
   Foundations (smallest), Growth (medium), Whole House (largest) —
   sizes should differ meaningfully, not subtly (this is the "higher
   plans become physically larger" instruction)
2. 0–60% scroll — All three fully risen, standing, subtle individual
   ambient light shift on each (cool→warm gradient breathing, offset
   timing per monolith)
3. Hover: the hovered monolith rises further (an additional ~15% height
   increase), light intensifies, a thin gold outline traces its edges,
   a card of plan details appears floating beside it (ReactBits
   spotlight-card, restyled)

Audio: low architectural drone, individual hover triggers a soft rising
tone specific to that monolith

**Transition Out:** ALL THREE monoliths simultaneously dim and recede
into darkness (not one at a time — simultaneous, this is the one place
besides Scene 1's open where we deliberately go back toward black) —
this darkening IS the opening beat of Scene 9

---

### Scene 9 — Ending
**Duration:** ~8-10s, mostly time-driven not scroll-driven (let it breathe)
**Trigger:** monoliths from Scene 8 fully dim to black

Beats:
1. 0s — Complete darkness (mirrors Scene 1's opening exactly — same
   black, same silence, this is the bookend)
2. 1.5s — Text fades in, centered: "You run the venue." — hold 2.5s
3. 4s — Long pause, TRUE silence (no ambient bed at all for ~1.5s —
   the only moment in the entire site with zero audio)
4. 5.5s — Second line fades in beneath/replacing: "We fill it." — the
   word "fill" in gold
5. 7s — Gold button materializes (not just fades — a soft particle-
   gather effect, tiny motes of light converging into the button shape,
   echoing Scene 4's particle language one last time): "Run Your
   Storyhouse Score"

Audio: silence → single held ambient tone returns at beat 4 (very
faint) → the tone gently swells into a soft resolving chord as the
button materializes

**Transition Out:** none — this is the terminal scene. Button click
routes to the actual scoring tool/form (out of scope for this
cinematic sequence, presumably a separate flow).