/**
 * Mirrors the CSS custom properties in app/globals.css. Three.js materials
 * take JS color values, not Tailwind classes, so 3D code should import these
 * constants instead of re-typing hex literals — keeps one source of truth.
 */
export const colors = {
  bgVoid: "#0A0A0A",
  bgCard: "#111111",
  warmWhite: "#EDEAE3",
  gold: "#B89B6A",
} as const;
