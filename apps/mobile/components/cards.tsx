// Domain cards: classes, trainers, products. Premium imagery + gold accents.
import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  colors,
  spacing,
  radius,
  fontSize,
  fontWeight,
  tracking,
  formatPrice,
  intensityColor,
  useLayout,
} from "@/theme";
import { Badge, Stars } from "./ui";
import { useFavorites, useCart } from "@/lib/store";
import type { GymClass, Trainer, Product } from "@iron/data";
import { getTrainer } from "@iron/data";

const blur = "L6PZfSi_.AyE_3t7t7R**0o#DgR4";

// ── ClassCard ───────────────────────────────────────────────────────────
export function ClassCard({ item, width }: { item: GymClass; width?: number | string }) {
  const trainer = getTrainer(item.trainerId);
  const isFav = useFavorites((s) => s.ids.includes(item.id));
  const toggle = useFavorites((s) => s.toggle);
  const ic = intensityColor(item.intensity);

  return (
    <Pressable
      onPress={() => router.push(`/class/${item.id}`)}
      style={({ pressed }) => [
        styles.classCard,
        { width: (width as any) ?? "100%" },
        pressed && { opacity: 0.9, transform: [{ scale: 0.995 }] },
      ]}
    >
      <View style={styles.classImageWrap}>
        <Image source={{ uri: item.image }} style={styles.classImage} placeholder={blur} contentFit="cover" transition={300} />
        <LinearGradient colors={["transparent", "rgba(10,10,11,0.95)"]} style={styles.classOverlay} />
        <View style={styles.classTopRow}>
          <Badge label={item.category} color={colors.gold} small />
          <Pressable
            onPress={(e) => {
              e.stopPropagation?.();
              toggle(item.id);
            }}
            hitSlop={10}
            style={styles.favBtn}
          >
            <Ionicons name={isFav ? "heart" : "heart-outline"} size={18} color={isFav ? colors.gold : colors.white} />
          </Pressable>
        </View>
        <View style={styles.classBottomMeta}>
          <View style={[styles.intensityDot, { backgroundColor: ic }]} />
          <Text style={[styles.intensityText, { color: ic }]}>{item.intensity}</Text>
        </View>
      </View>
      <View style={styles.classBody}>
        <Text style={styles.classTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.classTrainer}>with {trainer?.name ?? "Coach"}</Text>
        <View style={styles.classStats}>
          <Stat icon="time-outline" label={`${item.durationMin} min`} />
          <Stat icon="flame-outline" label={`${item.caloriesBurn} cal`} />
          <Stat icon="people-outline" label={`${item.capacity}`} />
        </View>
      </View>
    </Pressable>
  );
}

function Stat({ icon, label }: { icon: keyof typeof Ionicons.glyphMap; label: string }) {
  return (
    <View style={styles.miniStat}>
      <Ionicons name={icon} size={13} color={colors.textMuted} />
      <Text style={styles.miniStatText}>{label}</Text>
    </View>
  );
}

// ── TrainerCard ─────────────────────────────────────────────────────────
export function TrainerCard({ item, width }: { item: Trainer; width?: number | string }) {
  return (
    <Pressable
      onPress={() => router.push(`/trainer/${item.id}`)}
      style={({ pressed }) => [
        styles.trainerCard,
        { width: (width as any) ?? "100%" },
        pressed && { opacity: 0.9 },
      ]}
    >
      <Image source={{ uri: item.avatar }} style={styles.trainerImage} placeholder={blur} contentFit="cover" transition={300} />
      <LinearGradient colors={["transparent", "rgba(10,10,11,0.98)"]} style={styles.trainerOverlay} />
      <View style={styles.trainerBody}>
        <Text style={styles.trainerTitle}>{item.title}</Text>
        <Text style={styles.trainerName}>{item.name}</Text>
        <View style={styles.trainerMeta}>
          <Ionicons name="star" size={12} color={colors.gold} />
          <Text style={styles.trainerRating}>{item.rating.toFixed(1)}</Text>
          <Text style={styles.trainerDot}>·</Text>
          <Text style={styles.trainerSessions}>{item.yearsExperience} yrs</Text>
        </View>
      </View>
    </Pressable>
  );
}

// ── ProductCard ─────────────────────────────────────────────────────────
export function ProductCard({ item, width }: { item: Product; width?: number | string }) {
  const add = useCart((s) => s.add);
  return (
    <View style={[styles.productCard, { width: (width as any) ?? "100%" }]}>
      <Pressable onPress={() => router.push(`/product/${item.id}`)}>
        <View style={styles.productImageWrap}>
          <Image source={{ uri: item.image }} style={styles.productImage} placeholder={blur} contentFit="cover" transition={300} />
          {item.bestseller && (
            <View style={styles.bestsellerTag}>
              <Badge label="Bestseller" color={colors.gold} filled small />
            </View>
          )}
          {!item.inStock && (
            <View style={styles.soldOut}>
              <Text style={styles.soldOutText}>SOLD OUT</Text>
            </View>
          )}
        </View>
      </Pressable>
      <View style={styles.productBody}>
        <Text style={styles.productCat}>{item.category}</Text>
        <Text style={styles.productName} numberOfLines={2}>
          {item.name}
        </Text>
        <View style={styles.productRatingRow}>
          <Stars rating={item.rating} size={11} />
          <Text style={styles.productReviews}>({item.reviews})</Text>
        </View>
        <View style={styles.productPriceRow}>
          <View style={{ flexDirection: "row", alignItems: "baseline", gap: 6 }}>
            <Text style={styles.productPrice}>{formatPrice(item.price)}</Text>
            {item.compareAt && <Text style={styles.productCompare}>{formatPrice(item.compareAt)}</Text>}
          </View>
          <Pressable
            onPress={() => item.inStock && add(item)}
            disabled={!item.inStock}
            style={[styles.addBtn, !item.inStock && { opacity: 0.4 }]}
          >
            <Ionicons name="add" size={20} color={colors.black} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Class card
  classCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
  },
  classImageWrap: { height: 180, position: "relative" },
  classImage: { width: "100%", height: "100%", backgroundColor: colors.surfaceAlt },
  classOverlay: { position: "absolute", left: 0, right: 0, bottom: 0, height: "70%" },
  classTopRow: {
    position: "absolute",
    top: spacing.sm,
    left: spacing.sm,
    right: spacing.sm,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  favBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
  },
  classBottomMeta: {
    position: "absolute",
    bottom: spacing.sm,
    left: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  intensityDot: { width: 7, height: 7, borderRadius: 4 },
  intensityText: { fontSize: fontSize.xs, fontWeight: fontWeight.bold, letterSpacing: tracking.wide, textTransform: "uppercase" },
  classBody: { padding: spacing.md },
  classTitle: { color: colors.text, fontSize: fontSize.lg, fontWeight: fontWeight.bold, letterSpacing: tracking.tight },
  classTrainer: { color: colors.textMuted, fontSize: fontSize.sm, marginTop: 2 },
  classStats: { flexDirection: "row", gap: spacing.md, marginTop: spacing.sm },
  miniStat: { flexDirection: "row", alignItems: "center", gap: 4 },
  miniStatText: { color: colors.textSoft, fontSize: fontSize.xs },
  // Trainer card
  trainerCard: {
    height: 280,
    borderRadius: radius.lg,
    overflow: "hidden",
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  trainerImage: { ...StyleSheet.absoluteFillObject, width: "100%", height: "100%" },
  trainerOverlay: { position: "absolute", left: 0, right: 0, bottom: 0, height: "65%" },
  trainerBody: { position: "absolute", bottom: 0, left: 0, right: 0, padding: spacing.md },
  trainerTitle: {
    color: colors.gold,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: tracking.wider,
    textTransform: "uppercase",
  },
  trainerName: { color: colors.text, fontSize: fontSize.xl, fontWeight: fontWeight.heavy, marginTop: 2, letterSpacing: tracking.tight },
  trainerMeta: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 4 },
  trainerRating: { color: colors.text, fontSize: fontSize.sm, fontWeight: fontWeight.semibold },
  trainerDot: { color: colors.textMuted },
  trainerSessions: { color: colors.textMuted, fontSize: fontSize.sm },
  // Product card
  productCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
  },
  productImageWrap: { aspectRatio: 1, backgroundColor: colors.surfaceAlt, position: "relative" },
  productImage: { width: "100%", height: "100%" },
  bestsellerTag: { position: "absolute", top: spacing.sm, left: spacing.sm },
  soldOut: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(10,10,11,0.6)",
    alignItems: "center",
    justifyContent: "center",
  },
  soldOutText: { color: colors.text, fontWeight: fontWeight.heavy, letterSpacing: tracking.widest, fontSize: fontSize.sm },
  productBody: { padding: spacing.md },
  productCat: {
    color: colors.textMuted,
    fontSize: fontSize.xs,
    letterSpacing: tracking.wider,
    textTransform: "uppercase",
    fontWeight: fontWeight.semibold,
  },
  productName: { color: colors.text, fontSize: fontSize.md, fontWeight: fontWeight.semibold, marginTop: 4, minHeight: 40 },
  productRatingRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 6 },
  productReviews: { color: colors.textMuted, fontSize: fontSize.xs },
  productPriceRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: spacing.sm },
  productPrice: { color: colors.text, fontSize: fontSize.lg, fontWeight: fontWeight.heavy },
  productCompare: { color: colors.textMuted, fontSize: fontSize.sm, textDecorationLine: "line-through" },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.gold,
    alignItems: "center",
    justifyContent: "center",
  },
});
