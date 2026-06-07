// Profile — member dashboard: stats, bookings, favorites, account. Auth-gated.
import React from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors, spacing, radius, fontSize, fontWeight, tracking, useLayout } from "@/theme";
import { MobileHeader } from "@/components/MobileHeader";
import { Button, Card, Eyebrow } from "@/components/ui";
import { useAuth, useBookings, useFavorites } from "@/lib/store";
import { useClasses } from "@/lib/hooks";
import { getTrainer } from "@iron/data";

export default function Profile() {
  const { isMobile, contentMaxWidth, gutter } = useLayout();
  const insets = useSafeAreaInsets();
  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);
  const bookings = useBookings((s) => s.bookings);
  const cancel = useBookings((s) => s.cancel);
  const favIds = useFavorites((s) => s.ids);
  const { data: classes } = useClasses();

  const bottomPad = isMobile ? 90 + Math.max(insets.bottom, 12) : spacing.xxxl;
  const favClasses = (classes ?? []).filter((c) => favIds.includes(c.id));

  if (!user) {
    return (
      <SafeAreaView edges={["top"]} style={styles.safe}>
        <MobileHeader showCart={false} />
        <View style={styles.loggedOut}>
          <View style={styles.lockIcon}>
            <Ionicons name="person-circle-outline" size={56} color={colors.gold} />
          </View>
          <Text style={styles.loggedOutTitle}>Your training, your way</Text>
          <Text style={styles.loggedOutSub}>
            Sign in to track your bookings, save favourite classes, and manage your membership.
          </Text>
          <View style={{ width: "100%", maxWidth: 320, gap: spacing.sm, marginTop: spacing.lg }}>
            <Button label="Sign In" full size="lg" icon="log-in-outline" onPress={() => router.push("/auth")} />
            <Button label="Become a Member" variant="secondary" full onPress={() => router.push("/plans")} />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["top"]} style={styles.safe}>
      <MobileHeader showCart={false} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <View style={{ maxWidth: contentMaxWidth, alignSelf: "center", width: "100%", paddingHorizontal: gutter }}>
          {/* Member card */}
          <View style={styles.memberCard}>
            <LinearGradient colors={[colors.gold + "26", "transparent"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
            <View style={styles.memberTop}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.memberName}>{user.name}</Text>
                <Text style={styles.memberEmail}>{user.email}</Text>
              </View>
              <View style={styles.planTag}>
                <Ionicons name="diamond" size={12} color={colors.gold} />
                <Text style={styles.planTagText}>{user.plan}</Text>
              </View>
            </View>
            <View style={styles.memberStats}>
              <MemberStat value={String(bookings.length)} label="Booked" />
              <MemberStat value={String(favClasses.length)} label="Saved" />
              <MemberStat value="12" label="Day streak" />
              <MemberStat value="48" label="Sessions" />
            </View>
          </View>

          {/* Upcoming bookings */}
          <Eyebrow style={{ marginTop: spacing.xl, marginBottom: spacing.md }}>Upcoming</Eyebrow>
          {bookings.length === 0 ? (
            <Card style={styles.empty}>
              <Ionicons name="calendar-outline" size={28} color={colors.textMuted} />
              <Text style={styles.emptyText}>No classes booked yet</Text>
              <Button label="Browse classes" variant="secondary" size="sm" onPress={() => router.push("/classes")} />
            </Card>
          ) : (
            <View style={{ gap: spacing.sm }}>
              {bookings.map((b) => (
                <Card key={b.id} style={styles.bookingRow}>
                  <View style={styles.bookingTime}>
                    <Text style={styles.bookingDay}>{b.day}</Text>
                    <Text style={styles.bookingHour}>{b.time}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.bookingTitle}>{b.classTitle}</Text>
                    <Text style={styles.bookingMeta}>
                      {b.trainer} · {b.studio}
                    </Text>
                  </View>
                  <Pressable onPress={() => cancel(b.id)} hitSlop={8} style={styles.cancelBtn}>
                    <Ionicons name="close" size={18} color={colors.danger} />
                  </Pressable>
                </Card>
              ))}
            </View>
          )}

          {/* Saved classes */}
          {favClasses.length > 0 && (
            <>
              <Eyebrow style={{ marginTop: spacing.xl, marginBottom: spacing.md }}>Saved Classes</Eyebrow>
              <View style={{ gap: spacing.sm }}>
                {favClasses.map((c) => {
                  const tr = getTrainer(c.trainerId);
                  return (
                    <Card key={c.id} onPress={() => router.push(`/class/${c.id}`)} style={styles.savedRow}>
                      <Ionicons name="heart" size={18} color={colors.gold} />
                      <View style={{ flex: 1 }}>
                        <Text style={styles.bookingTitle}>{c.title}</Text>
                        <Text style={styles.bookingMeta}>{tr?.name}</Text>
                      </View>
                      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                    </Card>
                  );
                })}
              </View>
            </>
          )}

          {/* Account actions */}
          <Eyebrow style={{ marginTop: spacing.xl, marginBottom: spacing.md }}>Account</Eyebrow>
          <Card>
            <AccountRow icon="diamond-outline" label="Manage membership" onPress={() => router.push("/plans")} />
            <AccountRow icon="bag-handle-outline" label="My cart" onPress={() => router.push("/cart")} />
            <AccountRow icon="notifications-outline" label="Notifications" />
            <AccountRow icon="settings-outline" label="Settings" />
            <AccountRow icon="help-circle-outline" label="Help & support" last />
          </Card>

          <Button label="Sign Out" variant="ghost" full onPress={logout} style={{ marginTop: spacing.lg }} icon="log-out-outline" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function MemberStat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.mStat}>
      <Text style={styles.mStatValue}>{value}</Text>
      <Text style={styles.mStatLabel}>{label}</Text>
    </View>
  );
}

function AccountRow({
  icon,
  label,
  onPress,
  last,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress?: () => void;
  last?: boolean;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.accRow, !last && styles.accRowBorder]}>
      <Ionicons name={icon} size={20} color={colors.textSoft} />
      <Text style={styles.accLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg, overflow: "hidden" },
  loggedOut: { flex: 1, alignItems: "center", justifyContent: "center", padding: spacing.xl },
  lockIcon: { marginBottom: spacing.md },
  loggedOutTitle: { color: colors.text, fontSize: fontSize.xxl, fontWeight: fontWeight.heavy, textAlign: "center" },
  loggedOutSub: { color: colors.textSoft, fontSize: fontSize.md, textAlign: "center", marginTop: spacing.sm, lineHeight: 22, maxWidth: 340 },
  memberCard: {
    marginTop: spacing.md,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.gold + "33",
    backgroundColor: colors.surface,
    padding: spacing.lg,
    overflow: "hidden",
  },
  memberTop: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.gold,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: colors.black, fontSize: fontSize.xxl, fontWeight: fontWeight.heavy },
  memberName: { color: colors.text, fontSize: fontSize.xl, fontWeight: fontWeight.heavy, letterSpacing: tracking.tight },
  memberEmail: { color: colors.textMuted, fontSize: fontSize.sm, marginTop: 2 },
  planTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.goldSoft,
    borderWidth: 1,
    borderColor: colors.gold + "44",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  planTagText: { color: colors.gold, fontSize: fontSize.xs, fontWeight: fontWeight.bold },
  memberStats: { flexDirection: "row", marginTop: spacing.lg, paddingTop: spacing.lg, borderTopWidth: 1, borderTopColor: colors.hairline },
  mStat: { flex: 1, alignItems: "center" },
  mStatValue: { color: colors.text, fontSize: fontSize.xl, fontWeight: fontWeight.heavy },
  mStatLabel: { color: colors.textMuted, fontSize: fontSize.xs, marginTop: 2, textTransform: "uppercase", letterSpacing: tracking.wide },
  empty: { padding: spacing.xl, alignItems: "center", gap: spacing.sm },
  emptyText: { color: colors.textSoft, fontSize: fontSize.md },
  bookingRow: { flexDirection: "row", alignItems: "center", gap: spacing.md, padding: spacing.md },
  bookingTime: {
    width: 56,
    alignItems: "center",
    paddingVertical: spacing.xs,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
  },
  bookingDay: { color: colors.gold, fontSize: fontSize.xs, fontWeight: fontWeight.bold, textTransform: "uppercase" },
  bookingHour: { color: colors.text, fontSize: fontSize.md, fontWeight: fontWeight.bold },
  bookingTitle: { color: colors.text, fontSize: fontSize.md, fontWeight: fontWeight.semibold },
  bookingMeta: { color: colors.textMuted, fontSize: fontSize.sm, marginTop: 2 },
  cancelBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.dangerSoft, alignItems: "center", justifyContent: "center" },
  savedRow: { flexDirection: "row", alignItems: "center", gap: spacing.md, padding: spacing.md },
  accRow: { flexDirection: "row", alignItems: "center", gap: spacing.md, paddingVertical: spacing.md, paddingHorizontal: spacing.md },
  accRowBorder: { borderBottomWidth: 1, borderBottomColor: colors.hairline },
  accLabel: { color: colors.text, fontSize: fontSize.md, flex: 1 },
});
