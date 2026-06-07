// Compact mobile header shown on tab screens (desktop uses TopNav instead).
import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, fontSize, fontWeight, tracking, useLayout } from "@/theme";
import { useCart } from "@/lib/store";

export function MobileHeader({ title, showCart = true }: { title?: string; showCart?: boolean }) {
  const { isMobile } = useLayout();
  const cartCount = useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  if (!isMobile) return null;

  return (
    <View style={styles.wrap}>
      <Pressable onPress={() => router.push("/")} style={styles.brand}>
        <View style={styles.logoMark}>
          <Ionicons name="barbell" size={15} color={colors.black} />
        </View>
        <Text style={styles.brandText}>
          {title ?? (
            <>
              IRON<Text style={{ color: colors.gold }}>&</Text>ASH
            </>
          )}
        </Text>
      </Pressable>
      {showCart && (
        <Pressable onPress={() => router.push("/cart")} style={styles.cartBtn}>
          <Ionicons name="bag-handle-outline" size={22} color={colors.text} />
          {cartCount > 0 && (
            <View style={styles.cartDot}>
              <Text style={styles.cartDotText}>{cartCount}</Text>
            </View>
          )}
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  brand: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
  logoMark: {
    width: 26,
    height: 26,
    borderRadius: 7,
    backgroundColor: colors.gold,
    alignItems: "center",
    justifyContent: "center",
  },
  brandText: { color: colors.text, fontSize: fontSize.lg, fontWeight: fontWeight.heavy, letterSpacing: tracking.wide },
  cartBtn: { padding: 4 },
  cartDot: {
    position: "absolute",
    top: -2,
    right: -2,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.gold,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
  },
  cartDotText: { color: colors.black, fontSize: 9, fontWeight: fontWeight.heavy },
});
