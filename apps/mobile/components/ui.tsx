// Core UI primitives for IRON & ASH. Premium, consistent, reusable.
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
  TextStyle,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";
import { colors, spacing, radius, fontSize, fontWeight, tracking, shadow } from "@/theme";

function tap() {
  if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
}

// ── Button ──────────────────────────────────────────────────────────────
interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  icon?: keyof typeof Ionicons.glyphMap;
  iconRight?: keyof typeof Ionicons.glyphMap;
  loading?: boolean;
  disabled?: boolean;
  full?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Button({
  label,
  onPress,
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  loading,
  disabled,
  full,
  style,
}: ButtonProps) {
  const h = size === "sm" ? 38 : size === "lg" ? 56 : 48;
  const fs = size === "sm" ? fontSize.sm : size === "lg" ? fontSize.lg : fontSize.md;
  const px = size === "sm" ? spacing.md : spacing.lg;
  const isPrimary = variant === "primary";
  const isDanger = variant === "danger";

  const content = (
    <View style={styles.btnRow}>
      {loading ? (
        <ActivityIndicator color={isPrimary ? colors.black : colors.text} size="small" />
      ) : (
        <>
          {icon && (
            <Ionicons
              name={icon}
              size={fs + 3}
              color={isPrimary ? colors.black : isDanger ? colors.danger : colors.text}
            />
          )}
          <Text
            style={[
              styles.btnLabel,
              { fontSize: fs, color: isPrimary ? colors.black : isDanger ? colors.danger : colors.text },
            ]}
          >
            {label}
          </Text>
          {iconRight && (
            <Ionicons
              name={iconRight}
              size={fs + 3}
              color={isPrimary ? colors.black : isDanger ? colors.danger : colors.text}
            />
          )}
        </>
      )}
    </View>
  );

  return (
    <Pressable
      onPress={() => {
        if (disabled || loading) return;
        tap();
        onPress?.();
      }}
      disabled={disabled || loading}
      style={({ pressed }) => [
        { height: h, paddingHorizontal: px, borderRadius: radius.md, opacity: disabled ? 0.45 : 1 },
        full && { width: "100%" },
        variant === "secondary" && styles.btnSecondary,
        variant === "ghost" && styles.btnGhost,
        variant === "danger" && styles.btnDanger,
        pressed && { transform: [{ scale: 0.98 }] },
        isPrimary && shadow.gold,
        style,
      ]}
    >
      {isPrimary ? (
        <LinearGradient
          colors={[colors.goldBright, colors.gold]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFill, { borderRadius: radius.md }]}
        />
      ) : null}
      <View style={styles.btnInner}>{content}</View>
    </Pressable>
  );
}

// ── Badge / Pill ────────────────────────────────────────────────────────
export function Badge({
  label,
  color = colors.gold,
  filled,
  small,
}: {
  label: string;
  color?: string;
  filled?: boolean;
  small?: boolean;
}) {
  return (
    <View
      style={[
        styles.badge,
        small && { paddingVertical: 3, paddingHorizontal: 8 },
        filled ? { backgroundColor: color } : { borderWidth: 1, borderColor: color + "66", backgroundColor: color + "1A" },
      ]}
    >
      <Text
        style={[
          styles.badgeText,
          { fontSize: small ? fontSize.xs - 1 : fontSize.xs, color: filled ? colors.black : color },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

// ── Card ────────────────────────────────────────────────────────────────
export function Card({
  children,
  style,
  onPress,
  glow,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  glow?: boolean;
}) {
  const inner = <View style={[styles.card, glow && styles.cardGlow, style]}>{children}</View>;
  if (onPress) {
    return (
      <Pressable
        onPress={() => {
          tap();
          onPress();
        }}
        style={({ pressed }) => [pressed && { opacity: 0.85, transform: [{ scale: 0.995 }] }]}
      >
        {inner}
      </Pressable>
    );
  }
  return inner;
}

// ── Section heading ─────────────────────────────────────────────────────
export function SectionHead({
  eyebrow,
  title,
  action,
  onAction,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  action?: string;
  onAction?: () => void;
  align?: "left" | "center";
}) {
  return (
    <View style={[styles.sectionHead, align === "center" && { alignItems: "center" }]}>
      <View style={{ flex: 1, alignItems: align === "center" ? "center" : "flex-start" }}>
        {eyebrow && <Text style={styles.eyebrow}>{eyebrow}</Text>}
        <Text style={[styles.sectionTitle, align === "center" && { textAlign: "center" }]}>{title}</Text>
      </View>
      {action && (
        <Pressable onPress={onAction} style={styles.sectionAction}>
          <Text style={styles.sectionActionText}>{action}</Text>
          <Ionicons name="arrow-forward" size={14} color={colors.gold} />
        </Pressable>
      )}
    </View>
  );
}

// ── Divider ─────────────────────────────────────────────────────────────
export function Divider({ style }: { style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.divider, style]} />;
}

// ── Stat chip ───────────────────────────────────────────────────────────
export function StatBlock({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.statBlock}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

// ── Star rating ─────────────────────────────────────────────────────────
export function Stars({ rating, size = 13 }: { rating: number; size?: number }) {
  return (
    <View style={{ flexDirection: "row", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Ionicons
          key={i}
          name={i <= Math.round(rating) ? "star" : "star-outline"}
          size={size}
          color={colors.gold}
        />
      ))}
    </View>
  );
}

// ── Text helpers ────────────────────────────────────────────────────────
export function H1({ children, style }: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.h1, style]}>{children}</Text>;
}
export function Eyebrow({ children, style }: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.eyebrow, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  btnRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: spacing.xs },
  btnInner: { flex: 1, alignItems: "center", justifyContent: "center" },
  btnLabel: { fontWeight: fontWeight.bold, letterSpacing: tracking.wide },
  btnSecondary: { backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.borderStrong },
  btnGhost: { backgroundColor: "transparent", borderWidth: 1, borderColor: colors.border },
  btnDanger: { backgroundColor: colors.dangerSoft, borderWidth: 1, borderColor: colors.danger + "55" },
  badge: {
    alignSelf: "flex-start",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: radius.pill,
  },
  badgeText: { fontWeight: fontWeight.bold, letterSpacing: tracking.wider, textTransform: "uppercase" },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
  },
  cardGlow: { borderColor: colors.gold + "55", ...shadow.gold },
  sectionHead: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  eyebrow: {
    color: colors.gold,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: tracking.widest,
    textTransform: "uppercase",
    marginBottom: spacing.xs,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.heavy,
    letterSpacing: tracking.tight,
  },
  sectionAction: { flexDirection: "row", alignItems: "center", gap: 4, paddingBottom: 4 },
  sectionActionText: { color: colors.gold, fontSize: fontSize.sm, fontWeight: fontWeight.semibold },
  divider: { height: 1, backgroundColor: colors.hairline, marginVertical: spacing.lg },
  statBlock: { alignItems: "center" },
  statValue: {
    color: colors.text,
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.heavy,
    letterSpacing: tracking.tight,
  },
  statLabel: {
    color: colors.textMuted,
    fontSize: fontSize.xs,
    marginTop: 2,
    letterSpacing: tracking.wide,
    textTransform: "uppercase",
    textAlign: "center",
  },
  h1: {
    color: colors.text,
    fontSize: fontSize.xxxl,
    fontWeight: fontWeight.heavy,
    letterSpacing: tracking.tight,
  },
});
