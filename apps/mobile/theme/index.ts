// IRON & ASH design system — the single source of design truth.
// Black, elegant, gold. Never hardcode a colour or size outside this file.
import { useWindowDimensions } from "react-native";

export const colors = {
  // Base — deep, warm-tinted black for an expensive, soft feel.
  bg: "#0A0A0B",
  bgElevated: "#101013",
  surface: "#15151A",
  surfaceAlt: "#1C1C22",
  surfaceHover: "#23232B",
  // Borders / lines.
  border: "#26262E",
  borderStrong: "#34343E",
  hairline: "rgba(255,255,255,0.06)",
  // Gold accent system — the signature.
  gold: "#C9A24B",
  goldBright: "#E3C36A",
  goldDim: "#8A7234",
  goldSoft: "rgba(201,162,75,0.12)",
  goldGlow: "rgba(201,162,75,0.28)",
  // Text.
  text: "#F4F2ED",
  textSoft: "#B9B6AE",
  textMuted: "#7C7A74",
  textFaint: "#4D4C49",
  // Functional.
  success: "#3FB984",
  successSoft: "rgba(63,185,132,0.14)",
  danger: "#E0564B",
  dangerSoft: "rgba(224,86,75,0.14)",
  warning: "#E3A34A",
  info: "#5B9BD5",
  white: "#FFFFFF",
  black: "#000000",
  // Intensity colours.
  recovery: "#5B9BD5",
  moderate: "#3FB984",
  high: "#E3A34A",
  elite: "#E0564B",
} as const;

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 72,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 26,
  pill: 999,
} as const;

export const fontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 26,
  xxxl: 34,
  display: 46,
  hero: 60,
} as const;

export const fontWeight = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
  heavy: "800",
} as const;

// Letter spacing for that luxury typographic feel.
export const tracking = {
  tight: -0.5,
  normal: 0,
  wide: 0.5,
  wider: 1.5,
  widest: 3,
} as const;

export const shadow = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 8,
  },
  gold: {
    shadowColor: colors.gold,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 10,
  },
} as const;

// RN Web focus ring removal — spread inline, never in StyleSheet.create (§17).
export const webNoOutline = { outlineStyle: "none" } as object;

// ── Money ───────────────────────────────────────────────────────────────
export function formatPrice(n: number): string {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export function intensityColor(intensity: string): string {
  switch (intensity) {
    case "Recovery":
      return colors.recovery;
    case "Moderate":
      return colors.moderate;
    case "High":
      return colors.high;
    case "Elite":
      return colors.elite;
    default:
      return colors.textMuted;
  }
}

// ── Responsive ──────────────────────────────────────────────────────────
export interface Layout {
  width: number;
  height: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  contentMaxWidth: number;
  gutter: number;
}

export function useLayout(): Layout {
  const { width, height } = useWindowDimensions();
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1100;
  const isDesktop = width >= 1100;
  return {
    width,
    height,
    isMobile,
    isTablet,
    isDesktop,
    contentMaxWidth: isDesktop ? 1200 : isTablet ? 880 : width,
    gutter: isMobile ? spacing.md : spacing.xl,
  };
}
