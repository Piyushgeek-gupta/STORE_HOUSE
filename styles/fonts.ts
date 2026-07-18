/**
 * next/font local font definitions.
 *
 * PP Neue Machina, Canela, and Neue Montreal / Suisse International are
 * commercial fonts and their font files are not part of this repo yet.
 * next/font/local resolves file paths at build time, so referencing files
 * that don't exist would break `next dev`/`next build`.
 *
 * Once the licensed .woff2 files are dropped into public/fonts/, uncomment
 * the block below — the CSS variable names already match the fallback
 * stacks wired up in app/globals.css, so no other changes are required.
 */

// import localFont from "next/font/local";
//
// export const displayFont = localFont({
//   src: [
//     { path: "../public/fonts/PPNeueMachina-Regular.woff2", weight: "400", style: "normal" },
//     { path: "../public/fonts/PPNeueMachina-Bold.woff2", weight: "700", style: "normal" },
//   ],
//   variable: "--font-display",
//   display: "swap",
// });
//
// export const serifFont = localFont({
//   src: "../public/fonts/Canela-Regular.woff2",
//   variable: "--font-serif",
//   display: "swap",
// });
//
// export const bodyFont = localFont({
//   src: [
//     { path: "../public/fonts/NeueMontreal-Regular.woff2", weight: "400", style: "normal" },
//     { path: "../public/fonts/NeueMontreal-Medium.woff2", weight: "500", style: "normal" },
//   ],
//   variable: "--font-body",
//   display: "swap",
// });
//
// export const fontVariables = `${displayFont.variable} ${serifFont.variable} ${bodyFont.variable}`;

/** Empty until the block above is uncommented — safe to spread into a className today. */
export const fontVariables = "";
