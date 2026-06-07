// Product detail — image, price, add to cart, related products.
import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius, fontSize, fontWeight, tracking, formatPrice, useLayout } from "@/theme";
import { Button, Badge, Stars } from "@/components/ui";
import { DetailHeader } from "@/components/DetailHeader";
import { ProductCard } from "@/components/cards";
import { useProducts } from "@/lib/hooks";
import { useCart } from "@/lib/store";

export default function ProductDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isMobile, contentMaxWidth, gutter } = useLayout();
  const insets = useSafeAreaInsets();
  const { data } = useProducts();
  const product = (data ?? []).find((p) => p.id === id);
  const add = useCart((s) => s.add);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Product not found</Text>
        <Button label="Back to shop" onPress={() => router.push("/shop")} />
      </View>
    );
  }

  const related = (data ?? []).filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const bottomPad = 110 + Math.max(insets.bottom, 12);

  const handleAdd = () => {
    add(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <View style={styles.root}>
      <DetailHeader />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <View style={[!isMobile && { flexDirection: "row", maxWidth: contentMaxWidth, alignSelf: "center", width: "100%", paddingHorizontal: gutter, paddingTop: 80, gap: spacing.xl }]}>
          <View style={[styles.imageWrap, { height: isMobile ? 400 : 480 }, !isMobile && { flex: 1, borderRadius: radius.xl, marginTop: 0 }]}>
            <Image source={{ uri: product.image }} style={StyleSheet.absoluteFill} contentFit="cover" transition={300} />
          </View>

          <View style={[{ paddingHorizontal: isMobile ? gutter : 0, paddingTop: spacing.lg }, !isMobile && { flex: 1, maxWidth: 440 }]}>
            <View style={{ flexDirection: "row", gap: spacing.xs, marginBottom: spacing.sm }}>
              <Badge label={product.category} color={colors.gold} small />
              {product.bestseller && <Badge label="Bestseller" color={colors.success} small />}
            </View>
            <Text style={styles.name}>{product.name}</Text>
            <View style={styles.ratingRow}>
              <Stars rating={product.rating} size={15} />
              <Text style={styles.ratingText}>
                {product.rating} · {product.reviews} reviews
              </Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.price}>{formatPrice(product.price)}</Text>
              {product.compareAt && <Text style={styles.compare}>{formatPrice(product.compareAt)}</Text>}
              {product.compareAt && (
                <Badge label={`Save ${formatPrice(product.compareAt - product.price)}`} color={colors.danger} small />
              )}
            </View>
            <Text style={styles.desc}>{product.description}</Text>

            <View style={styles.qtyRow}>
              <Text style={styles.qtyLabel}>Quantity</Text>
              <View style={styles.qtyControl}>
                <Pressable onPress={() => setQty((q) => Math.max(1, q - 1))} style={styles.qtyBtn}>
                  <Ionicons name="remove" size={18} color={colors.text} />
                </Pressable>
                <Text style={styles.qtyValue}>{qty}</Text>
                <Pressable onPress={() => setQty((q) => q + 1)} style={styles.qtyBtn}>
                  <Ionicons name="add" size={18} color={colors.text} />
                </Pressable>
              </View>
            </View>

            {!isMobile && (
              <Button
                label={added ? "Added to cart ✓" : product.inStock ? "Add to cart" : "Out of stock"}
                icon={added ? undefined : "bag-add"}
                full
                size="lg"
                disabled={!product.inStock}
                onPress={handleAdd}
                style={{ marginTop: spacing.lg }}
              />
            )}

            <View style={styles.perks}>
              <PerkRow icon="rocket-outline" text="Free express shipping over $75" />
              <PerkRow icon="shield-checkmark-outline" text="30-day money-back guarantee" />
              <PerkRow icon="leaf-outline" text="Lab-tested, member approved" />
            </View>
          </View>
        </View>

        {related.length > 0 && (
          <View style={{ maxWidth: contentMaxWidth, alignSelf: "center", width: "100%", paddingHorizontal: gutter, marginTop: spacing.xl }}>
            <Text style={styles.relatedLabel}>You might also like</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.md }}>
              {related.map((p) => (
                <ProductCard key={p.id} item={p} width={isMobile ? 180 : 220} />
              ))}
            </ScrollView>
          </View>
        )}
      </ScrollView>

      {isMobile && (
        <View style={[styles.stickyBar, { paddingBottom: Math.max(insets.bottom, 8) + 8 }]}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.md, paddingHorizontal: gutter }}>
            <View>
              <Text style={styles.stickyLabel}>Total</Text>
              <Text style={styles.stickyValue}>{formatPrice(product.price * qty)}</Text>
            </View>
            <Button
              label={added ? "Added ✓" : product.inStock ? "Add to cart" : "Out of stock"}
              icon={added ? undefined : "bag-add"}
              full
              style={{ flex: 1 }}
              disabled={!product.inStock}
              onPress={handleAdd}
            />
          </View>
        </View>
      )}
    </View>
  );
}

function PerkRow({ icon, text }: { icon: keyof typeof Ionicons.glyphMap; text: string }) {
  return (
    <View style={styles.perkRow}>
      <Ionicons name={icon} size={18} color={colors.textSoft} />
      <Text style={styles.perkText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  notFound: { flex: 1, backgroundColor: colors.bg, alignItems: "center", justifyContent: "center", gap: spacing.md },
  notFoundText: { color: colors.text, fontSize: fontSize.lg },
  imageWrap: { width: "100%", backgroundColor: colors.surfaceAlt, overflow: "hidden" },
  name: { color: colors.text, fontSize: fontSize.xxl, fontWeight: fontWeight.heavy, letterSpacing: tracking.tight },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginTop: spacing.sm },
  ratingText: { color: colors.textMuted, fontSize: fontSize.sm },
  priceRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginTop: spacing.md },
  price: { color: colors.text, fontSize: fontSize.xxxl, fontWeight: fontWeight.heavy },
  compare: { color: colors.textMuted, fontSize: fontSize.lg, textDecorationLine: "line-through" },
  desc: { color: colors.textSoft, fontSize: fontSize.md, lineHeight: 24, marginTop: spacing.md },
  qtyRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: spacing.lg },
  qtyLabel: { color: colors.text, fontSize: fontSize.md, fontWeight: fontWeight.semibold },
  qtyControl: { flexDirection: "row", alignItems: "center", backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border },
  qtyBtn: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  qtyValue: { color: colors.text, fontSize: fontSize.lg, fontWeight: fontWeight.bold, minWidth: 32, textAlign: "center" },
  perks: { marginTop: spacing.lg, gap: spacing.sm, paddingTop: spacing.lg, borderTopWidth: 1, borderTopColor: colors.hairline },
  perkRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  perkText: { color: colors.textSoft, fontSize: fontSize.sm },
  relatedLabel: { color: colors.text, fontSize: fontSize.lg, fontWeight: fontWeight.bold, marginBottom: spacing.md },
  stickyBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(13,13,16,0.96)",
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  stickyLabel: { color: colors.textMuted, fontSize: fontSize.xs, textTransform: "uppercase", letterSpacing: tracking.wide },
  stickyValue: { color: colors.text, fontSize: fontSize.lg, fontWeight: fontWeight.heavy },
});
