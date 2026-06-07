// Desktop top navigation bar. Hidden on mobile (bottom tabs take over).
import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { router, usePathname } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius, fontSize, fontWeight, tracking, useLayout } from "@/theme";
import { useCart, useAuth } from "@/lib/store";
import { Button } from "./ui";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/classes", label: "Classes" },
  { href: "/trainers", label: "Trainers" },
  { href: "/plans", label: "Membership" },
  { href: "/shop", label: "Shop" },
];

export function TopNav() {
  const { isMobile, contentMaxWidth, gutter } = useLayout();
  const pathname = usePathname();
  const cartCount = useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  const user = useAuth((s) => s.user);

  if (isMobile) return null;

  return (
    <View style={styles.wrap}>
      <View style={[styles.inner, { maxWidth: contentMaxWidth, paddingHorizontal: gutter }]}>
        <Pressable onPress={() => router.push("/")} style={styles.brand}>
          <View style={styles.logoMark}>
            <Ionicons name="barbell" size={18} color={colors.black} />
          </View>
          <Text style={styles.brandText}>
            IRON<Text style={{ color: colors.gold }}> & </Text>ASH
          </Text>
        </Pressable>

        <View style={styles.links}>
          {LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <Pressable key={l.href} onPress={() => router.push(l.href as any)} style={styles.link}>
                <Text style={[styles.linkText, active && { color: colors.text }]}>{l.label}</Text>
                {active && <View style={styles.linkUnderline} />}
              </Pressable>
            );
          })}
        </View>

        <View style={styles.actions}>
          <Pressable onPress={() => router.push("/cart")} style={styles.iconBtn}>
            <Ionicons name="bag-handle-outline" size={22} color={colors.text} />
            {cartCount > 0 && (
              <View style={styles.cartDot}>
                <Text style={styles.cartDotText}>{cartCount}</Text>
              </View>
            )}
          </Pressable>
          {user ? (
            <Pressable onPress={() => router.push("/profile")} style={styles.avatarBtn}>
              <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
            </Pressable>
          ) : (
            <Button label="Join Now" size="sm" onPress={() => router.push("/plans")} />
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: "rgba(10,10,11,0.92)",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    zIndex: 50,
  },
  inner: {
    width: "100%",
    alignSelf: "center",
    height: 72,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  logoMark: {
    width: 32,
    height: 32,
    borderRadius: 9,
    backgroundColor: colors.gold,
    alignItems: "center",
    justifyContent: "center",
  },
  brandText: { color: colors.text, fontSize: fontSize.lg, fontWeight: fontWeight.heavy, letterSpacing: tracking.wider },
  links: { flexDirection: "row", gap: spacing.xl },
  link: { paddingVertical: spacing.sm },
  linkText: { color: colors.textSoft, fontSize: fontSize.md, fontWeight: fontWeight.medium, letterSpacing: tracking.wide },
  linkUnderline: {
    height: 2,
    backgroundColor: colors.gold,
    borderRadius: 2,
    marginTop: 5,
  },
  actions: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  iconBtn: { padding: 6 },
  cartDot: {
    position: "absolute",
    top: -2,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.gold,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  cartDotText: { color: colors.black, fontSize: 10, fontWeight: fontWeight.heavy },
  avatarBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.gold + "66",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: colors.gold, fontWeight: fontWeight.heavy, fontSize: fontSize.md },
});
