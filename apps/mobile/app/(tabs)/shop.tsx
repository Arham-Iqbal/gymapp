// Shop — supplements, apparel, gear, recovery. Add to cart inline.
import React, { useMemo, useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, spacing, radius, fontSize, fontWeight, useLayout } from "@/theme";
import { MobileHeader } from "@/components/MobileHeader";
import { ProductCard } from "@/components/cards";
import { Eyebrow, H1 } from "@/components/ui";
import { useProducts } from "@/lib/hooks";

const CATEGORIES = ["All", "Supplements", "Apparel", "Gear", "Recovery"];

export default function Shop() {
  const { isMobile, isDesktop, contentMaxWidth, gutter } = useLayout();
  const insets = useSafeAreaInsets();
  const { data } = useProducts();
  const [cat, setCat] = useState("All");

  const filtered = useMemo(() => {
    const all = data ?? [];
    return cat === "All" ? all : all.filter((p) => p.category === cat);
  }, [data, cat]);

  const cols = isMobile ? 2 : isDesktop ? 4 : 3;
  const cardW = (contentMaxWidth - gutter * 2 - spacing.md * (cols - 1)) / cols;
  const bottomPad = isMobile ? 90 + Math.max(insets.bottom, 12) : spacing.xxxl;

  return (
    <SafeAreaView edges={["top"]} style={styles.safe}>
      <MobileHeader />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <View style={{ maxWidth: contentMaxWidth, alignSelf: "center", width: "100%", paddingHorizontal: gutter }}>
          <View style={styles.head}>
            <Eyebrow>The Store</Eyebrow>
            <H1 style={{ fontSize: isMobile ? 32 : 44 }}>Fuel & Gear</H1>
            <Text style={styles.sub}>Premium supplements and equipment, curated by our coaches.</Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: spacing.xs, paddingVertical: spacing.xs }}
            style={{ marginBottom: spacing.lg }}
          >
            {CATEGORIES.map((c) => (
              <Pressable key={c} onPress={() => setCat(c)} style={[styles.chip, cat === c && styles.chipActive]}>
                <Text style={[styles.chipText, cat === c && styles.chipTextActive]}>{c}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.grid}>
            {filtered.map((p) => (
              <View key={p.id} style={{ width: cardW, minWidth: 0, marginBottom: spacing.md }}>
                <ProductCard item={p} />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg, overflow: "hidden" },
  head: { paddingTop: spacing.md, marginBottom: spacing.lg },
  sub: { color: colors.textSoft, fontSize: fontSize.md, marginTop: spacing.sm, lineHeight: 22 },
  chip: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipActive: { backgroundColor: colors.gold, borderColor: colors.gold },
  chipText: { color: colors.textSoft, fontSize: fontSize.sm, fontWeight: fontWeight.semibold },
  chipTextActive: { color: colors.black, fontWeight: fontWeight.bold },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
});
