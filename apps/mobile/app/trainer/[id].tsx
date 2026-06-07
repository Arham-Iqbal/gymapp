// Trainer detail — cover, bio, specialties, certs, classes they coach.
import React from "react";
import { View, Text, StyleSheet, ScrollView, Linking } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius, fontSize, fontWeight, tracking, useLayout } from "@/theme";
import { Button, Badge } from "@/components/ui";
import { DetailHeader } from "@/components/DetailHeader";
import { ClassCard } from "@/components/cards";
import { useTrainers, useClasses } from "@/lib/hooks";

export default function TrainerDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isMobile, contentMaxWidth, gutter } = useLayout();
  const insets = useSafeAreaInsets();
  const { data: trainers } = useTrainers();
  const { data: classes } = useClasses();
  const trainer = (trainers ?? []).find((t) => t.id === id);

  if (!trainer) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Coach not found</Text>
        <Button label="All trainers" onPress={() => router.push("/trainers")} />
      </View>
    );
  }

  const theirClasses = (classes ?? []).filter((c) => c.trainerId === trainer.id);
  const bottomPad = spacing.xxxl + Math.max(insets.bottom, 12);

  return (
    <View style={styles.root}>
      <DetailHeader />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <View style={[styles.cover, { height: isMobile ? 340 : 440 }]}>
          <Image source={{ uri: trainer.cover }} style={StyleSheet.absoluteFill} contentFit="cover" transition={300} />
          <LinearGradient colors={["rgba(10,10,11,0.4)", "transparent", colors.bg]} locations={[0, 0.45, 1]} style={StyleSheet.absoluteFill} />
        </View>

        <View style={{ maxWidth: contentMaxWidth, alignSelf: "center", width: "100%", paddingHorizontal: gutter, marginTop: -80 }}>
          <Image source={{ uri: trainer.avatar }} style={styles.avatar} contentFit="cover" />
          <Text style={styles.title}>{trainer.title}</Text>
          <Text style={[styles.name, { fontSize: isMobile ? 34 : 44 }]}>{trainer.name}</Text>

          <View style={styles.statsBar}>
            <Stat value={trainer.rating.toFixed(1)} label="Rating" icon="star" />
            <Stat value={`${trainer.yearsExperience}`} label="Years" />
            <Stat value={`${(trainer.sessions / 1000).toFixed(1)}k`} label="Sessions" />
          </View>

          <Text style={styles.sectionLabel}>Biography</Text>
          <Text style={styles.bio}>{trainer.bio}</Text>

          <Text style={styles.sectionLabel}>Specialties</Text>
          <View style={styles.tagRow}>
            {trainer.specialties.map((s) => (
              <Badge key={s} label={s} color={colors.gold} />
            ))}
          </View>

          <Text style={styles.sectionLabel}>Certifications</Text>
          <View style={{ gap: spacing.xs }}>
            {trainer.certifications.map((c) => (
              <View key={c} style={styles.certRow}>
                <Ionicons name="ribbon-outline" size={18} color={colors.gold} />
                <Text style={styles.certText}>{c}</Text>
              </View>
            ))}
          </View>

          <Button
            label={`Follow ${trainer.instagram}`}
            variant="secondary"
            icon="logo-instagram"
            full
            style={{ marginTop: spacing.lg }}
            onPress={() => Linking.openURL("https://instagram.com")}
          />

          {theirClasses.length > 0 && (
            <>
              <Text style={styles.sectionLabel}>Classes by {trainer.name.split(" ")[0]}</Text>
              <View style={[!isMobile && { flexDirection: "row", flexWrap: "wrap", gap: spacing.md }]}>
                {theirClasses.map((c) => (
                  <View
                    key={c.id}
                    style={[
                      isMobile && { marginBottom: spacing.md },
                      !isMobile && { width: (contentMaxWidth - gutter * 2 - spacing.md) / 2, minWidth: 0 },
                    ]}
                  >
                    <ClassCard item={c} />
                  </View>
                ))}
              </View>
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

function Stat({ value, label, icon }: { value: string; label: string; icon?: keyof typeof Ionicons.glyphMap }) {
  return (
    <View style={styles.stat}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
        {icon && <Ionicons name={icon} size={16} color={colors.gold} />}
        <Text style={styles.statValue}>{value}</Text>
      </View>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  notFound: { flex: 1, backgroundColor: colors.bg, alignItems: "center", justifyContent: "center", gap: spacing.md },
  notFoundText: { color: colors.text, fontSize: fontSize.lg },
  cover: { width: "100%", backgroundColor: colors.surfaceAlt },
  avatar: { width: 96, height: 96, borderRadius: 48, borderWidth: 3, borderColor: colors.gold, backgroundColor: colors.surfaceAlt },
  title: { color: colors.gold, fontSize: fontSize.sm, fontWeight: fontWeight.bold, textTransform: "uppercase", letterSpacing: tracking.wider, marginTop: spacing.md },
  name: { color: colors.text, fontWeight: fontWeight.heavy, letterSpacing: tracking.tight, marginTop: 2 },
  statsBar: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.lg,
    marginTop: spacing.lg,
  },
  stat: { flex: 1, alignItems: "center", gap: 2 },
  statValue: { color: colors.text, fontSize: fontSize.xl, fontWeight: fontWeight.heavy },
  statLabel: { color: colors.textMuted, fontSize: fontSize.xs, textTransform: "uppercase", letterSpacing: tracking.wide },
  sectionLabel: { color: colors.text, fontSize: fontSize.lg, fontWeight: fontWeight.bold, marginTop: spacing.xl, marginBottom: spacing.sm },
  bio: { color: colors.textSoft, fontSize: fontSize.md, lineHeight: 24 },
  tagRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  certRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  certText: { color: colors.textSoft, fontSize: fontSize.md },
});
