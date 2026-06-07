// Class detail — hero, description, schedule, book via bottom-sheet modal (§19).
import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView, Modal } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import {
  colors,
  spacing,
  radius,
  fontSize,
  fontWeight,
  tracking,
  intensityColor,
  useLayout,
} from "@/theme";
import { Button, Badge } from "@/components/ui";
import { DetailHeader } from "@/components/DetailHeader";
import { useClasses } from "@/lib/hooks";
import { useFavorites, useBookings, useAuth } from "@/lib/store";
import { getTrainer } from "@iron/data";
import type { ClassSlot } from "@iron/data";

export default function ClassDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isMobile, contentMaxWidth, gutter } = useLayout();
  const insets = useSafeAreaInsets();
  const { data } = useClasses();
  const cls = (data ?? []).find((c) => c.id === id);
  const isFav = useFavorites((s) => (id ? s.ids.includes(id) : false));
  const toggleFav = useFavorites((s) => s.toggle);
  const [sheetOpen, setSheetOpen] = useState(false);

  if (!cls) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Class not found</Text>
        <Button label="Back to classes" onPress={() => router.push("/classes")} />
      </View>
    );
  }

  const trainer = getTrainer(cls.trainerId);
  const ic = intensityColor(cls.intensity);
  const bottomPad = 110 + Math.max(insets.bottom, 12);

  return (
    <View style={styles.root}>
      <DetailHeader
        onAction={() => id && toggleFav(id)}
        actionIcon={isFav ? "heart" : "heart-outline"}
        actionActive={isFav}
      />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <View style={[styles.hero, { height: isMobile ? 360 : 460 }]}>
          <Image source={{ uri: cls.image }} style={StyleSheet.absoluteFill} contentFit="cover" transition={300} />
          <LinearGradient colors={["rgba(10,10,11,0.3)", "transparent", colors.bg]} locations={[0, 0.5, 1]} style={StyleSheet.absoluteFill} />
        </View>

        <View style={{ maxWidth: contentMaxWidth, alignSelf: "center", width: "100%", paddingHorizontal: gutter, marginTop: -60 }}>
          <View style={styles.metaRow}>
            <Badge label={cls.category} color={colors.gold} small />
            <View style={styles.intensityPill}>
              <View style={[styles.dot, { backgroundColor: ic }]} />
              <Text style={[styles.intensityText, { color: ic }]}>{cls.intensity}</Text>
            </View>
          </View>
          <Text style={[styles.title, { fontSize: isMobile ? 34 : 48 }]}>{cls.title}</Text>

          {trainer && (
            <Pressable onPress={() => router.push(`/trainer/${trainer.id}`)} style={styles.trainerRow}>
              <Image source={{ uri: trainer.avatar }} style={styles.trainerAvatar} />
              <View>
                <Text style={styles.trainerName}>{trainer.name}</Text>
                <Text style={styles.trainerTitle}>{trainer.title}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.textMuted} style={{ marginLeft: "auto" }} />
            </Pressable>
          )}

          <View style={styles.statsBar}>
            <StatCell icon="time-outline" value={`${cls.durationMin}`} label="minutes" />
            <StatCell icon="flame-outline" value={`${cls.caloriesBurn}`} label="calories" />
            <StatCell icon="people-outline" value={`${cls.capacity}`} label="max spots" />
          </View>

          <Text style={styles.sectionLabel}>About this class</Text>
          <Text style={styles.desc}>{cls.description}</Text>

          <Text style={styles.sectionLabel}>Equipment</Text>
          <View style={styles.tagRow}>
            {cls.equipment.map((e) => (
              <View key={e} style={styles.tag}>
                <Text style={styles.tagText}>{e}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionLabel}>This week's schedule</Text>
          <View style={{ gap: spacing.sm }}>
            {cls.schedule.map((s) => (
              <View key={s.id} style={styles.slotRow}>
                <View style={styles.slotTime}>
                  <Text style={styles.slotDay}>{s.day}</Text>
                  <Text style={styles.slotHour}>{s.time}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.slotStudio}>{s.studio}</Text>
                  <Text style={[styles.slotSpots, s.spotsLeft <= 3 && { color: colors.warning }]}>
                    {s.spotsLeft} spot{s.spotsLeft === 1 ? "" : "s"} left
                  </Text>
                </View>
                <Button label="Book" size="sm" onPress={() => setSheetOpen(true)} />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Sticky CTA */}
      <View style={[styles.stickyBar, { paddingBottom: Math.max(insets.bottom, 8) + 8 }]}>
        <View style={{ maxWidth: contentMaxWidth, alignSelf: "center", width: "100%", paddingHorizontal: gutter, flexDirection: "row", alignItems: "center", gap: spacing.md }}>
          <View>
            <Text style={styles.stickyLabel}>Free for members</Text>
            <Text style={styles.stickyValue}>Reserve your spot</Text>
          </View>
          <Button label="Book a session" icon="calendar" full style={{ flex: 1 }} onPress={() => setSheetOpen(true)} />
        </View>
      </View>

      <BookingSheet cls={cls} open={sheetOpen} onClose={() => setSheetOpen(false)} />
    </View>
  );
}

function StatCell({ icon, value, label }: { icon: keyof typeof Ionicons.glyphMap; value: string; label: string }) {
  return (
    <View style={styles.statCell}>
      <Ionicons name={icon} size={20} color={colors.gold} />
      <Text style={styles.statCellValue}>{value}</Text>
      <Text style={styles.statCellLabel}>{label}</Text>
    </View>
  );
}

// ── Booking sheet (modal, not inline — §19) ───────────────────────────────
function BookingSheet({ cls, open, onClose }: { cls: any; open: boolean; onClose: () => void }) {
  const { isMobile } = useLayout();
  const insets = useSafeAreaInsets();
  const user = useAuth((s) => s.user);
  const book = useBookings((s) => s.book);
  const bookings = useBookings((s) => s.bookings);
  const trainer = getTrainer(cls.trainerId);
  const [confirmed, setConfirmed] = useState<string | null>(null);

  const handleBook = (slot: ClassSlot) => {
    if (!user) {
      onClose();
      router.push("/auth");
      return;
    }
    book({
      classId: cls.id,
      classTitle: cls.title,
      slotId: slot.id,
      day: slot.day,
      time: slot.time,
      studio: slot.studio,
      trainer: trainer?.name ?? "Coach",
    });
    setConfirmed(slot.id);
    setTimeout(() => {
      setConfirmed(null);
      onClose();
    }, 1400);
  };

  return (
    <Modal visible={open} transparent animationType={isMobile ? "slide" : "fade"} onRequestClose={onClose}>
      <Pressable style={styles.sheetBackdrop} onPress={onClose}>
        <Pressable
          style={[styles.sheet, isMobile ? styles.sheetMobile : styles.sheetDesktop, { paddingBottom: Math.max(insets.bottom, 16) + 8 }]}
          onPress={(e) => e.stopPropagation?.()}
        >
          <View style={styles.sheetHandle} />
          <Text style={styles.sheetTitle}>Book {cls.title}</Text>
          <Text style={styles.sheetSub}>Choose a time slot below.</Text>
          {!user && (
            <View style={styles.authNotice}>
              <Ionicons name="lock-closed" size={14} color={colors.gold} />
              <Text style={styles.authNoticeText}>Sign in to confirm your booking</Text>
            </View>
          )}
          <View style={{ gap: spacing.sm, marginTop: spacing.md }}>
            {cls.schedule.map((s: ClassSlot) => {
              const already = bookings.some((b) => b.slotId === s.id);
              const isConfirmed = confirmed === s.id;
              return (
                <Pressable
                  key={s.id}
                  onPress={() => !already && handleBook(s)}
                  style={[styles.sheetSlot, (already || isConfirmed) && styles.sheetSlotBooked]}
                >
                  <View style={styles.slotTime}>
                    <Text style={styles.slotDay}>{s.day}</Text>
                    <Text style={styles.slotHour}>{s.time}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.slotStudio}>{s.studio}</Text>
                    <Text style={styles.slotSpots}>{s.spotsLeft} left</Text>
                  </View>
                  {isConfirmed ? (
                    <View style={styles.confirmedTag}>
                      <Ionicons name="checkmark-circle" size={18} color={colors.success} />
                      <Text style={styles.confirmedText}>Booked!</Text>
                    </View>
                  ) : already ? (
                    <Text style={styles.alreadyText}>Reserved</Text>
                  ) : (
                    <Ionicons name="add-circle" size={26} color={colors.gold} />
                  )}
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  notFound: { flex: 1, backgroundColor: colors.bg, alignItems: "center", justifyContent: "center", gap: spacing.md },
  notFoundText: { color: colors.text, fontSize: fontSize.lg },
  hero: { width: "100%", backgroundColor: colors.surfaceAlt },
  metaRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  intensityPill: { flexDirection: "row", alignItems: "center", gap: 5 },
  dot: { width: 7, height: 7, borderRadius: 4 },
  intensityText: { fontSize: fontSize.xs, fontWeight: fontWeight.bold, textTransform: "uppercase", letterSpacing: tracking.wide },
  title: { color: colors.text, fontWeight: fontWeight.heavy, letterSpacing: tracking.tight, marginTop: spacing.sm },
  trainerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing.md,
    padding: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  trainerAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.surfaceAlt },
  trainerName: { color: colors.text, fontSize: fontSize.md, fontWeight: fontWeight.bold },
  trainerTitle: { color: colors.gold, fontSize: fontSize.xs, fontWeight: fontWeight.semibold, textTransform: "uppercase", letterSpacing: tracking.wide },
  statsBar: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.lg,
    marginTop: spacing.lg,
  },
  statCell: { flex: 1, alignItems: "center", gap: 4 },
  statCellValue: { color: colors.text, fontSize: fontSize.xl, fontWeight: fontWeight.heavy },
  statCellLabel: { color: colors.textMuted, fontSize: fontSize.xs, textTransform: "uppercase", letterSpacing: tracking.wide },
  sectionLabel: { color: colors.text, fontSize: fontSize.lg, fontWeight: fontWeight.bold, marginTop: spacing.xl, marginBottom: spacing.sm },
  desc: { color: colors.textSoft, fontSize: fontSize.md, lineHeight: 24 },
  tagRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  tag: { backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.border, paddingVertical: 6, paddingHorizontal: 12, borderRadius: radius.pill },
  tagText: { color: colors.textSoft, fontSize: fontSize.sm },
  slotRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  slotTime: { width: 56, alignItems: "center", paddingVertical: 6, backgroundColor: colors.surfaceAlt, borderRadius: radius.sm },
  slotDay: { color: colors.gold, fontSize: fontSize.xs, fontWeight: fontWeight.bold, textTransform: "uppercase" },
  slotHour: { color: colors.text, fontSize: fontSize.md, fontWeight: fontWeight.bold },
  slotStudio: { color: colors.text, fontSize: fontSize.md, fontWeight: fontWeight.semibold },
  slotSpots: { color: colors.textMuted, fontSize: fontSize.sm, marginTop: 2 },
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
  stickyLabel: { color: colors.gold, fontSize: fontSize.xs, fontWeight: fontWeight.bold, textTransform: "uppercase", letterSpacing: tracking.wide },
  stickyValue: { color: colors.text, fontSize: fontSize.md, fontWeight: fontWeight.semibold },
  // Sheet
  sheetBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.65)", justifyContent: "flex-end" },
  sheet: { backgroundColor: colors.bgElevated, padding: spacing.lg, borderWidth: 1, borderColor: colors.border },
  sheetMobile: { borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl },
  sheetDesktop: { maxWidth: 480, width: "100%", alignSelf: "center", borderRadius: radius.xl, marginBottom: spacing.xxl },
  sheetHandle: { width: 40, height: 4, borderRadius: 2, backgroundColor: colors.borderStrong, alignSelf: "center", marginBottom: spacing.md },
  sheetTitle: { color: colors.text, fontSize: fontSize.xl, fontWeight: fontWeight.heavy },
  sheetSub: { color: colors.textMuted, fontSize: fontSize.sm, marginTop: 2 },
  authNotice: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.goldSoft,
    padding: spacing.sm,
    borderRadius: radius.sm,
    marginTop: spacing.md,
  },
  authNoticeText: { color: colors.goldBright, fontSize: fontSize.sm },
  sheetSlot: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  sheetSlotBooked: { borderColor: colors.success + "55", backgroundColor: colors.successSoft },
  confirmedTag: { flexDirection: "row", alignItems: "center", gap: 4 },
  confirmedText: { color: colors.success, fontSize: fontSize.sm, fontWeight: fontWeight.bold },
  alreadyText: { color: colors.success, fontSize: fontSize.sm, fontWeight: fontWeight.semibold },
});
