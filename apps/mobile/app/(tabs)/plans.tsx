// Membership — pricing tiers with monthly/yearly toggle. Premium pricing cards.
import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors, spacing, radius, fontSize, fontWeight, tracking, formatPrice, useLayout } from "@/theme";
import { MobileHeader } from "@/components/MobileHeader";
import { Button, Badge, Eyebrow } from "@/components/ui";
import { usePlans, usePublicSettings } from "@/lib/hooks";
import { useAuth } from "@/lib/store";
import type { MembershipPlan } from "@iron/data";

export default function Plans() {
  const { isMobile, isDesktop, contentMaxWidth, gutter } = useLayout();
  const insets = useSafeAreaInsets();
  const { data } = usePlans();
  const settings = usePublicSettings();
  const [yearly, setYearly] = useState(false);

  const discount = settings.data?.joinDiscountPct ?? 0;
  const cardW = isMobile ? "100%" : (contentMaxWidth - gutter * 2 - spacing.md * 2) / 3;
  const bottomPad = isMobile ? 90 + Math.max(insets.bottom, 12) : spacing.xxxl;

  return (
    <SafeAreaView edges={["top"]} style={styles.safe}>
      <MobileHeader showCart={false} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <View style={{ maxWidth: contentMaxWidth, alignSelf: "center", width: "100%", paddingHorizontal: gutter }}>
          <View style={styles.head}>
            <Eyebrow>Membership</Eyebrow>
            <Text style={[styles.title, { fontSize: isMobile ? 34 : 50 }]}>
              Choose your <Text style={{ color: colors.gold }}>standard</Text>.
            </Text>
            <Text style={styles.sub}>
              Every tier unlocks the full club. The difference is how far you want to go.
            </Text>

            {discount > 0 && (
              <View style={styles.discountBanner}>
                <Ionicons name="pricetag" size={14} color={colors.gold} />
                <Text style={styles.discountText}>Limited offer: {discount}% off your first 3 months</Text>
              </View>
            )}

            <View style={styles.toggle}>
              <Pressable onPress={() => setYearly(false)} style={[styles.toggleBtn, !yearly && styles.toggleActive]}>
                <Text style={[styles.toggleText, !yearly && styles.toggleTextActive]}>Monthly</Text>
              </Pressable>
              <Pressable onPress={() => setYearly(true)} style={[styles.toggleBtn, yearly && styles.toggleActive]}>
                <Text style={[styles.toggleText, yearly && styles.toggleTextActive]}>Yearly</Text>
                <View style={styles.saveTag}>
                  <Text style={styles.saveTagText}>SAVE 17%</Text>
                </View>
              </Pressable>
            </View>
          </View>

          <View style={[styles.grid, !isMobile && { flexDirection: "row", alignItems: "stretch", gap: spacing.md }]}>
            {(data ?? []).map((p) => (
              <PlanCard key={p.id} plan={p} yearly={yearly} discount={discount} width={cardW} />
            ))}
          </View>

          <Text style={styles.fine}>
            All memberships include a 7-day satisfaction guarantee. Cancel anytime. Prices in USD.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function PlanCard({
  plan,
  yearly,
  discount,
  width,
}: {
  plan: MembershipPlan;
  yearly: boolean;
  discount: number;
  width: number | string;
}) {
  const user = useAuth((s) => s.user);
  const signup = useAuth((s) => s.signup);
  const base = yearly ? plan.priceYearly : plan.priceMonthly;
  const price = discount > 0 ? Math.round(base * (1 - discount / 100)) : base;
  const period = yearly ? "/ year" : "/ month";

  return (
    <View style={[styles.planCard, plan.highlight && styles.planCardHighlight, { width: width as any }]}>
      {plan.highlight && (
        <LinearGradient colors={[colors.gold + "1A", "transparent"]} style={StyleSheet.absoluteFill} />
      )}
      <View style={styles.planHeader}>
        {plan.badge && <Badge label={plan.badge} color={plan.highlight ? colors.gold : colors.textSoft} filled={plan.highlight} small />}
        <Text style={styles.planName}>{plan.name}</Text>
        <Text style={styles.planTagline}>{plan.tagline}</Text>
      </View>

      <View style={styles.priceRow}>
        {discount > 0 && <Text style={styles.priceWas}>{formatPrice(base)}</Text>}
        <View style={{ flexDirection: "row", alignItems: "baseline", gap: 6 }}>
          <Text style={[styles.price, plan.highlight && { color: colors.gold }]}>{formatPrice(price)}</Text>
          <Text style={styles.pricePeriod}>{period}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.perks}>
        {plan.perks.map((perk) => (
          <View key={perk} style={styles.perkRow}>
            <Ionicons name="checkmark-circle" size={18} color={plan.highlight ? colors.gold : colors.success} />
            <Text style={styles.perkText}>{perk}</Text>
          </View>
        ))}
      </View>

      <Button
        label={user ? "Switch to this plan" : `Join ${plan.name}`}
        variant={plan.highlight ? "primary" : "secondary"}
        full
        size="lg"
        onPress={() => {
          if (user) {
            // simple plan switch
            signup(user.name, user.email, plan.name);
            router.push("/profile");
          } else {
            router.push({ pathname: "/auth", params: { plan: plan.name } });
          }
        }}
        style={{ marginTop: spacing.lg }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg, overflow: "hidden" },
  head: { paddingTop: spacing.md, marginBottom: spacing.xl, alignItems: "center" },
  title: { color: colors.text, fontWeight: fontWeight.heavy, letterSpacing: tracking.tight, textAlign: "center", marginTop: spacing.xs },
  sub: { color: colors.textSoft, fontSize: fontSize.md, marginTop: spacing.sm, lineHeight: 22, textAlign: "center", maxWidth: 480 },
  discountBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.goldSoft,
    borderWidth: 1,
    borderColor: colors.gold + "44",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
    marginTop: spacing.lg,
  },
  discountText: { color: colors.goldBright, fontSize: fontSize.sm, fontWeight: fontWeight.semibold },
  toggle: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 4,
    marginTop: spacing.lg,
  },
  toggleBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 8, paddingHorizontal: spacing.lg, borderRadius: radius.pill },
  toggleActive: { backgroundColor: colors.gold },
  toggleText: { color: colors.textSoft, fontSize: fontSize.sm, fontWeight: fontWeight.semibold },
  toggleTextActive: { color: colors.black, fontWeight: fontWeight.bold },
  saveTag: { backgroundColor: colors.black + "22", paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  saveTagText: { color: colors.black, fontSize: 9, fontWeight: fontWeight.heavy, letterSpacing: tracking.wide },
  grid: {},
  planCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    marginBottom: spacing.md,
    overflow: "hidden",
  },
  planCardHighlight: { borderColor: colors.gold + "66", borderWidth: 1.5 },
  planHeader: { marginBottom: spacing.lg, gap: spacing.xs, alignItems: "flex-start" },
  planName: { color: colors.text, fontSize: fontSize.xxl, fontWeight: fontWeight.heavy, letterSpacing: tracking.tight, marginTop: spacing.xs },
  planTagline: { color: colors.textMuted, fontSize: fontSize.sm },
  priceRow: { gap: 2 },
  priceWas: { color: colors.textMuted, fontSize: fontSize.md, textDecorationLine: "line-through" },
  price: { color: colors.text, fontSize: 40, fontWeight: fontWeight.heavy, letterSpacing: tracking.tight },
  pricePeriod: { color: colors.textMuted, fontSize: fontSize.md },
  divider: { height: 1, backgroundColor: colors.hairline, marginVertical: spacing.lg },
  perks: { gap: spacing.sm },
  perkRow: { flexDirection: "row", alignItems: "flex-start", gap: spacing.sm },
  perkText: { color: colors.textSoft, fontSize: fontSize.sm, flex: 1, lineHeight: 20 },
  fine: { color: colors.textFaint, fontSize: fontSize.xs, textAlign: "center", marginTop: spacing.xl, lineHeight: 18 },
});
