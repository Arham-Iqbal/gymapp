// Cart — line items, qty controls, order summary, checkout (client-side).
import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors, spacing, radius, fontSize, fontWeight, tracking, formatPrice, useLayout } from "@/theme";
import { Button } from "@/components/ui";
import { DetailHeader } from "@/components/DetailHeader";
import { useCart } from "@/lib/store";

export default function Cart() {
  const { isMobile, contentMaxWidth, gutter } = useLayout();
  const insets = useSafeAreaInsets();
  const lines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const [placed, setPlaced] = useState(false);

  const subtotal = lines.reduce((n, l) => n + l.product.price * l.qty, 0);
  const shipping = subtotal > 75 || subtotal === 0 ? 0 : 9;
  const total = subtotal + shipping;
  const bottomPad = 200 + Math.max(insets.bottom, 12);

  if (placed) {
    return (
      <SafeAreaView edges={["top"]} style={styles.safe}>
        <DetailHeader />
        <View style={styles.success}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark" size={44} color={colors.black} />
          </View>
          <Text style={styles.successTitle}>Order confirmed</Text>
          <Text style={styles.successSub}>Your gear is on the way. Check your email for tracking.</Text>
          <Button label="Continue shopping" full size="lg" onPress={() => router.push("/shop")} style={{ maxWidth: 320, marginTop: spacing.lg }} />
        </View>
      </SafeAreaView>
    );
  }

  if (lines.length === 0) {
    return (
      <SafeAreaView edges={["top"]} style={styles.safe}>
        <DetailHeader />
        <View style={styles.empty}>
          <Ionicons name="bag-handle-outline" size={56} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySub}>Browse the store for premium supplements and gear.</Text>
          <Button label="Shop now" onPress={() => router.push("/shop")} style={{ marginTop: spacing.md }} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["top"]} style={styles.safe}>
      <DetailHeader />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <View style={{ maxWidth: contentMaxWidth, alignSelf: "center", width: "100%", paddingHorizontal: gutter, paddingTop: 70 }}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Cart ({lines.length})</Text>
            <Pressable onPress={clear}>
              <Text style={styles.clearText}>Clear all</Text>
            </Pressable>
          </View>

          <View style={{ gap: spacing.sm }}>
            {lines.map((l) => (
              <View key={l.product.id} style={styles.line}>
                <Image source={{ uri: l.product.image }} style={styles.lineImage} contentFit="cover" />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.lineName} numberOfLines={2}>
                    {l.product.name}
                  </Text>
                  <Text style={styles.linePrice}>{formatPrice(l.product.price)}</Text>
                  <View style={styles.lineControls}>
                    <View style={styles.qtyControl}>
                      <Pressable onPress={() => setQty(l.product.id, l.qty - 1)} style={styles.qtyBtn}>
                        <Ionicons name="remove" size={16} color={colors.text} />
                      </Pressable>
                      <Text style={styles.qtyValue}>{l.qty}</Text>
                      <Pressable onPress={() => setQty(l.product.id, l.qty + 1)} style={styles.qtyBtn}>
                        <Ionicons name="add" size={16} color={colors.text} />
                      </Pressable>
                    </View>
                    <Pressable onPress={() => remove(l.product.id)} hitSlop={8}>
                      <Ionicons name="trash-outline" size={18} color={colors.textMuted} />
                    </Pressable>
                  </View>
                </View>
                <Text style={styles.lineTotal}>{formatPrice(l.product.price * l.qty)}</Text>
              </View>
            ))}
          </View>

          <View style={styles.summary}>
            <SummaryRow label="Subtotal" value={formatPrice(subtotal)} />
            <SummaryRow label="Shipping" value={shipping === 0 ? "FREE" : formatPrice(shipping)} />
            <View style={styles.summaryDivider} />
            <SummaryRow label="Total" value={formatPrice(total)} big />
          </View>
        </View>
      </ScrollView>

      <View style={[styles.checkoutBar, { paddingBottom: Math.max(insets.bottom, 8) + 8 }]}>
        <View style={{ maxWidth: contentMaxWidth, alignSelf: "center", width: "100%", paddingHorizontal: gutter }}>
          <Button
            label={`Checkout · ${formatPrice(total)}`}
            icon="lock-closed"
            full
            size="lg"
            onPress={() => {
              clear();
              setPlaced(true);
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

function SummaryRow({ label, value, big }: { label: string; value: string; big?: boolean }) {
  return (
    <View style={styles.summaryRow}>
      <Text style={[styles.summaryLabel, big && { fontSize: fontSize.lg, color: colors.text, fontWeight: fontWeight.bold }]}>{label}</Text>
      <Text style={[styles.summaryValue, big && { fontSize: fontSize.xl, color: colors.gold }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg, overflow: "hidden" },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", padding: spacing.xl, gap: spacing.sm },
  emptyTitle: { color: colors.text, fontSize: fontSize.xl, fontWeight: fontWeight.heavy },
  emptySub: { color: colors.textSoft, fontSize: fontSize.md, textAlign: "center", maxWidth: 280 },
  success: { flex: 1, alignItems: "center", justifyContent: "center", padding: spacing.xl },
  successIcon: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.gold, alignItems: "center", justifyContent: "center", marginBottom: spacing.lg },
  successTitle: { color: colors.text, fontSize: fontSize.xxl, fontWeight: fontWeight.heavy },
  successSub: { color: colors.textSoft, fontSize: fontSize.md, textAlign: "center", marginTop: spacing.sm, maxWidth: 320 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.lg },
  title: { color: colors.text, fontSize: fontSize.xxl, fontWeight: fontWeight.heavy, letterSpacing: tracking.tight },
  clearText: { color: colors.danger, fontSize: fontSize.sm, fontWeight: fontWeight.semibold },
  line: { flexDirection: "row", gap: spacing.md, backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.sm },
  lineImage: { width: 76, height: 76, borderRadius: radius.md, backgroundColor: colors.surfaceAlt },
  lineName: { color: colors.text, fontSize: fontSize.md, fontWeight: fontWeight.semibold },
  linePrice: { color: colors.textMuted, fontSize: fontSize.sm, marginTop: 2 },
  lineControls: { flexDirection: "row", alignItems: "center", gap: spacing.md, marginTop: spacing.sm },
  qtyControl: { flexDirection: "row", alignItems: "center", backgroundColor: colors.surfaceAlt, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.border },
  qtyBtn: { width: 32, height: 32, alignItems: "center", justifyContent: "center" },
  qtyValue: { color: colors.text, fontSize: fontSize.md, fontWeight: fontWeight.bold, minWidth: 26, textAlign: "center" },
  lineTotal: { color: colors.text, fontSize: fontSize.md, fontWeight: fontWeight.heavy },
  summary: { marginTop: spacing.xl, backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg },
  summaryRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 6 },
  summaryLabel: { color: colors.textSoft, fontSize: fontSize.md },
  summaryValue: { color: colors.text, fontSize: fontSize.md, fontWeight: fontWeight.semibold },
  summaryDivider: { height: 1, backgroundColor: colors.hairline, marginVertical: spacing.sm },
  checkoutBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(13,13,16,0.96)",
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
});
