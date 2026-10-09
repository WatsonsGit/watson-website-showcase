/**
 * Watson Saintsulne — Life Performance Mastery Brand Tokens
 * Source of truth for all visual values. Import from here, never hardcode.
 *
 * v2 (March 2026): Ember deepened to #AD5038. Ember = foundation, Gold = support.
 */

// ─── Colors ───

export const colors = {
  // Foundation — Ember (Brand Lead)
  ember: "#AD5038",
  emberLight: "#C4694F",
  emberBright: "#D07A5C",
  emberDeep: "#8B3A25",

  // Warm Support — Gold
  gold: "#C4A574",
  goldLight: "#D4B88A",
  goldDark: "#A88C5E",

  // Secondary — Content Taxonomy
  sage: "#5C7A6B",
  sageLight: "#7A9B8A",
  slate: "#4A5D6B",
  slateLight: "#6A8090",

  // Backgrounds — Light
  cream: "#FAF9F6",
  warmWhite: "#F5F2ED",
  parchment: "#EEE9E0",

  // Backgrounds — Dark
  charcoal: "#2A2A2A",
  darkBg: "#181818",
  darkSurface: "#1F1F1F",
  darkElevated: "#262626",
  darkBorder: "#333333",
} as const;

// ─── Gradients ───

export const gradients = {
  warm: `linear-gradient(135deg, ${colors.ember}, ${colors.gold})`,
  ember: `linear-gradient(135deg, ${colors.emberDeep}, ${colors.ember}, ${colors.emberLight})`,
  warmVertical: `linear-gradient(to bottom, ${colors.ember}, ${colors.gold})`,
} as const;

// ─── Typography ───

export const fonts = {
  display: "'Playfair Display', serif",
  tagline: "'Cormorant Garamond', serif",
  body: "'Source Sans 3', sans-serif",
  tech: "'JetBrains Mono', monospace",
  reading: "'Crimson Pro', 'Georgia', serif",
} as const;

export const fontSizes = {
  // Hero headlines
  h1: { size: "clamp(2.5rem, 5vw, 4rem)", weight: 700, lineHeight: 1.1 },
  // Section titles
  h2: { size: "clamp(2rem, 4vw, 2.5rem)", weight: 600, lineHeight: 1.2 },
  // Subsection titles
  h3: { size: "clamp(1.125rem, 2vw, 1.25rem)", weight: 600, lineHeight: 1.35 },
  // Taglines (Cormorant italic)
  tagline: { size: "clamp(1rem, 2vw, 1.5rem)", weight: 500, lineHeight: 1.5 },
  // Body copy
  body: { size: "1rem", weight: 400, lineHeight: 1.7 },
  // Blog body (Crimson Pro)
  reading: { size: "1.0625rem", weight: 400, lineHeight: 1.85 },
  // Small labels
  label: { size: "0.625rem", weight: 600, lineHeight: 1.4, letterSpacing: "0.1em", textTransform: "uppercase" as const },
  // Tech metadata
  tech: { size: "0.625rem", weight: 400, lineHeight: 1.4, letterSpacing: "0.05em" },
} as const;

// ─── Design Motifs ───

export const patterns = {
  crosshatch: {
    backgroundImage: `
      linear-gradient(45deg, transparent 49%, rgba(173,80,56,0.025) 49%, rgba(173,80,56,0.025) 51%, transparent 51%),
      linear-gradient(-45deg, transparent 49%, rgba(196,165,116,0.02) 49%, rgba(196,165,116,0.02) 51%, transparent 51%)
    `,
    backgroundSize: "36px 36px",
  },
} as const;

export const motifs = {
  cornerAccent: {
    light: { borderWidth: 1.5, color: colors.ember, opacity: 0.2 },
    dark: { borderWidth: 1.5, color: colors.ember, opacity: 0.14 },
    defaultSize: 24,
  },
  accentBar: {
    width: 4,
    background: gradients.warmVertical,
    borderRadius: 2,
  },
  gradientBar: {
    height: 2,
    background: gradients.warm,
    borderRadius: 1,
  },
} as const;

// ─── Component Tokens ───

export const components = {
  pill: {
    padding: "4px 14px",
    borderRadius: 14,
    font: fonts.body,
    fontWeight: 600,
    fontSize: "0.625rem",
    letterSpacing: "0.0625em",
    textTransform: "uppercase" as const,
  },
  cta: {
    padding: "14px 32px",
    borderRadius: 6,
    font: fonts.body,
    fontWeight: 600,
    fontSize: "0.75rem",
    letterSpacing: "0.075em",
    textTransform: "uppercase" as const,
    variants: {
      ember: { bg: colors.ember, color: "#fff", shadow: "0 4px 20px rgba(173,80,56,0.3)" },
      gradient: { bg: gradients.warm, color: "#fff", shadow: "0 4px 20px rgba(173,80,56,0.3)" },
      outline: { bg: "transparent", color: colors.ember, border: `1.5px solid ${colors.ember}` },
      outlineLight: { bg: "transparent", color: colors.parchment, border: `1.5px solid ${colors.emberLight}` },
      dark: { bg: colors.charcoal, color: "#fff", shadow: "0 4px 20px rgba(0,0,0,0.2)" },
    },
  },
  monogram: {
    font: fonts.display,
    fontWeight: 700,
    wColor: { light: colors.charcoal, dark: colors.parchment },
    sColor: colors.ember,
    underline: { width: "85%", height: 1.5, background: gradients.warm },
  },
} as const;

// ─── Spacing ───

export const spacing = {
  sectionPadding: { x: 24, y: 100 },
  maxWidth: 960,
  heroMaxWidth: 800,
  contentMaxWidth: 600,
  gap: { sm: 8, md: 16, lg: 24, xl: 32, section: 64 },
} as const;

// ─── Breakpoints ───

export const breakpoints = {
  mobile: 768,
  tablet: 1024,
  desktop: 1280,
} as const;

// ─── Animations ───

export const animations = {
  transition: "all 0.3s ease",
  hoverScale: "scale(1.02)",
  scrollReveal: {
    initial: { opacity: 0, transform: "translateY(20px)" },
    animate: { opacity: 1, transform: "translateY(0)" },
    duration: "0.6s",
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  pulseWarm: {
    animation: "pulse-warm 4s ease-in-out infinite",
    keyframes: `@keyframes pulse-warm {
      0%, 100% { opacity: var(--dot-opacity); }
      50% { opacity: calc(var(--dot-opacity) * 0.4); }
    }`,
  },
} as const;

// ─── Floating Tech Dots ───
// Small 4px dots with gentle pulse animation. Dark sections only. Maximum 3 per section.

export const floatingDots = {
  size: 4,
  borderRadius: "50%",
  variants: {
    ember: { background: colors.ember, opacity: 0.45 },
    gold: { background: colors.gold, opacity: 0.2 },
    slate: { background: colors.slate, opacity: 0.15 },
  },
} as const;

// ─── Content Taxonomy ───

export const taxonomy = {
  "faith-growth": { color: colors.sage, label: "Faith & Growth" },
  "ai-systems": { color: colors.slate, label: "AI & Systems" },
  "take-action": { color: colors.ember, label: "Take Action" },
  "philosophy": { color: colors.goldDark, label: "Philosophy" },
  "build-in-public": { color: colors.slate, label: "Build in Public" },
  "default": { color: colors.ember, label: "All" },
} as const;

// ─── Social Links ───

export const social = {
  youtube: "https://youtube.com/@watsonsaintsulne",
  twitter: "https://x.com/imwatson_os",
  instagram: "https://instagram.com/i.m.watson",
  linkedin: "https://linkedin.com/in/watsonsaintsulne",
  tiktok: "https://tiktok.com/@i.m.watson",
} as const;

// ─── Tailwind CSS Variable Map ───
// Add these to globals.css :root for Tailwind v4 integration
export const cssVariables = `
:root {
  --ember: #AD5038;
  --ember-light: #C4694F;
  --ember-bright: #D07A5C;
  --ember-deep: #8B3A25;
  --gold: #C4A574;
  --gold-light: #D4B88A;
  --gold-dark: #A88C5E;
  --sage: #5C7A6B;
  --sage-light: #7A9B8A;
  --slate: #4A5D6B;
  --slate-light: #6A8090;
  --cream: #FAF9F6;
  --warm-white: #F5F2ED;
  --parchment: #EEE9E0;
  --charcoal: #2A2A2A;
  --dark-bg: #181818;
  --dark-surface: #1F1F1F;
  --dark-elevated: #262626;
  --dark-border: #333333;
  --gradient-warm: linear-gradient(135deg, #AD5038, #C4A574);
  --gradient-ember: linear-gradient(135deg, #8B3A25, #AD5038, #C4694F);
  --font-display: 'Playfair Display', serif;
  --font-tagline: 'Cormorant Garamond', serif;
  --font-body: 'Source Sans 3', sans-serif;
  --font-tech: 'JetBrains Mono', monospace;
  --font-reading: 'Crimson Pro', 'Georgia', serif;
}
`;
