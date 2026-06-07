// Trainers — meet the coaching roster.
import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, spacing, fontSize, useLayout } from "@/theme";
import { MobileHeader } from "@/components/MobileHeader";
import { TrainerCard } from "@/components/cards";
import { Eyebrow, H1 } from "@/components/ui";
import { useTrainers } from "@/lib/hooks";

export default function Trainers() {
  const { isMobile, isDesktop, contentMaxWidth, gutter } = useLayout();
  const insets = useSafeAreaInsets();
  const { data } = useTrainers();

  const cardW = isMobile
    ? (contentMaxWidth - gutter * 2 - spacing.md) / 2
    : isDesktop
    ? (contentMaxWidth - gutter * 2 - spacing.md * 3) / 4
    : (contentMaxWidth - gutter * 2 - spacing.md * 2) / 3;
  const bottomPad = isMobile ? 90 + Math.max(insets.bottom, 12) : spacing.xxxl;

  return (
    <SafeAreaView edges={["top"]} style={styles.safe}>
      <MobileHeader showCart={false} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <View style={{ maxWidth: contentMaxWidth, alignSelf: "center", width: "100%", paddingHorizontal: gutter }}>
          <View style={styles.head}>
            <Eyebrow>The Team</Eyebrow>
            <H1 style={{ fontSize: isMobile ? 32 : 44 }}>Elite Coaches</H1>
            <Text style={styles.sub}>
              World-class specialists who've coached champions. Every session is led by a master of their craft.
            </Text>
          </View>
          <View style={[styles.grid, { gap: spacing.md }]}>
            {(data ?? []).map((t) => (
              <View key={t.id} style={{ width: cardW as any, minWidth: 0 }}>
                <TrainerCard item={t} />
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
  sub: { color: colors.textSoft, fontSize: fontSize.md, marginTop: spacing.sm, lineHeight: 22, maxWidth: 560 },
  grid: { flexDirection: "row", flexWrap: "wrap" },
});
