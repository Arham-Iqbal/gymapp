// Classes — browsable, filterable schedule of signature sessions.
import React, { useMemo, useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius, fontSize, fontWeight, tracking, useLayout } from "@/theme";
import { MobileHeader } from "@/components/MobileHeader";
import { ClassCard } from "@/components/cards";
import { Eyebrow, H1 } from "@/components/ui";
import { useClasses } from "@/lib/hooks";

const CATEGORIES = ["All", "Strength", "Conditioning", "Mind & Body", "Combat"];

export default function Classes() {
  const { isMobile, isDesktop, contentMaxWidth, gutter } = useLayout();
  const insets = useSafeAreaInsets();
  const { data } = useClasses();
  const [cat, setCat] = useState("All");

  const filtered = useMemo(() => {
    const all = data ?? [];
    return cat === "All" ? all : all.filter((c) => c.category === cat);
  }, [data, cat]);

  const cardW = isMobile ? "100%" : isDesktop ? (contentMaxWidth - gutter * 2 - spacing.md * 2) / 3 : (contentMaxWidth - gutter * 2 - spacing.md) / 2;
  const bottomPad = isMobile ? 90 + Math.max(insets.bottom, 12) : spacing.xxxl;

  return (
    <SafeAreaView edges={["top"]} style={styles.safe}>
      <MobileHeader showCart={false} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <View style={{ maxWidth: contentMaxWidth, alignSelf: "center", width: "100%", paddingHorizontal: gutter }}>
          <View style={styles.head}>
            <Eyebrow>Move with purpose</Eyebrow>
            <H1 style={{ fontSize: isMobile ? 32 : 44 }}>Classes & Schedule</H1>
            <Text style={styles.sub}>
              {filtered.length} expert-led sessions. Filter by discipline, find your slot, secure your spot.
            </Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: spacing.xs, paddingVertical: spacing.xs }}
            style={{ marginBottom: spacing.lg }}
          >
            {CATEGORIES.map((c) => (
              <Pressable
                key={c}
                onPress={() => setCat(c)}
                style={[styles.chip, cat === c && styles.chipActive]}
              >
                <Text style={[styles.chipText, cat === c && styles.chipTextActive]}>{c}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={[styles.grid, !isMobile && { flexDirection: "row", flexWrap: "wrap", gap: spacing.md }]}>
            {filtered.map((c) => (
              <View key={c.id} style={[isMobile && { marginBottom: spacing.md }, { width: cardW as any, minWidth: 0 }]}>
                <ClassCard item={c} />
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
  grid: {},
});
