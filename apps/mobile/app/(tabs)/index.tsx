// IRON & ASH — the landing page. A long page of small premium sections (§19).
import React from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSafeAreaInsets } from "react-native-safe-area-context";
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
  useLayout,
} from "@/theme";
import { Button, Badge, SectionHead, StatBlock, Stars, Card } from "@/components/ui";
import { ClassCard, TrainerCard, ProductCard } from "@/components/cards";
import { MobileHeader } from "@/components/MobileHeader";
import {
  useClasses,
  useTrainers,
  usePlans,
  useProducts,
  useTestimonials,
  useFacilities,
  useStats,
  usePublicSettings,
} from "@/lib/hooks";
import { formatPrice } from "@/theme";

const HERO = "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1600&q=80";

export default function Home() {
  const { isMobile, isDesktop, contentMaxWidth, gutter } = useLayout();
  const insets = useSafeAreaInsets();
  const classes = useClasses();
  const trainers = useTrainers();
  const plans = usePlans();
  const products = useProducts();
  const testimonials = useTestimonials();
  const facilities = useFacilities();
  const stats = useStats();
  const settings = usePublicSettings();

  const cardW = isMobile ? 280 : isDesktop ? 300 : 300;
  const trainerW = isMobile ? 220 : 240;
  const productW = isMobile ? 180 : 240;

  const bottomPad = isMobile ? 90 + Math.max(insets.bottom, 12) : spacing.xxxl;

  const featuredClasses = (classes.data ?? []).slice(0, 6);
  const featuredTrainers = (trainers.data ?? []).filter((t) => t.featured);
  const bestsellers = (products.data ?? []).filter((p) => p.bestseller);
  const announcement =
    settings.data?.announcementActive && settings.data?.announcement ? settings.data.announcement : null;

  return (
    <SafeAreaView edges={["top"]} style={styles.safe}>
      <MobileHeader />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        {announcement && (
          <View style={styles.announcement}>
            <Ionicons name="megaphone" size={14} color={colors.gold} />
            <Text style={styles.announcementText}>{announcement}</Text>
          </View>
        )}

        {/* ── HERO ────────────────────────────────────────────────── */}
        <View style={[styles.hero, { height: isMobile ? 560 : 680 }]}>
          <Image source={{ uri: HERO }} style={StyleSheet.absoluteFill} contentFit="cover" transition={400} />
          <LinearGradient
            colors={["rgba(10,10,11,0.55)", "rgba(10,10,11,0.4)", colors.bg]}
            locations={[0, 0.5, 1]}
            style={StyleSheet.absoluteFill}
          />
          <View style={[styles.heroContent, { maxWidth: contentMaxWidth, paddingHorizontal: gutter }]}>
            <View style={styles.heroBadge}>
              <View style={styles.heroBadgeDot} />
              <Text style={styles.heroBadgeText}>NOW ENROLLING · LIMITED MEMBERSHIPS</Text>
            </View>
            <Text style={[styles.heroTitle, { fontSize: isMobile ? 44 : 76 }]}>
              FORGE THE{"\n"}
              <Text style={{ color: colors.gold }}>STRONGEST</Text> YOU.
            </Text>
            <Text style={[styles.heroSub, { maxWidth: 520 }]}>
              A members-only fitness sanctuary where elite coaching, world-class facilities, and
              relentless standards turn ambition into iron.
            </Text>
            <View style={[styles.heroCtas, isMobile && { flexDirection: "column", width: "100%" }]}>
              <Button
                label="Become a Member"
                size="lg"
                icon="diamond"
                full={isMobile}
                onPress={() => router.push("/plans")}
              />
              <Button
                label="Explore Classes"
                variant="secondary"
                size="lg"
                full={isMobile}
                onPress={() => router.push("/classes")}
              />
            </View>
          </View>
        </View>

        {/* ── STATS BAR ───────────────────────────────────────────── */}
        <View style={[styles.section, { maxWidth: contentMaxWidth, paddingHorizontal: gutter }]}>
          <View style={styles.statsRow}>
            {(stats.data ?? []).map((s, i) => (
              <View key={s.label} style={[styles.statItem, i < (stats.data?.length ?? 0) - 1 && styles.statDivider]}>
                <StatBlock value={s.value} label={s.label} />
              </View>
            ))}
          </View>
        </View>

        {/* ── FACILITIES ──────────────────────────────────────────── */}
        <View style={[styles.section, { maxWidth: contentMaxWidth, paddingHorizontal: gutter }]}>
          <SectionHead eyebrow="The Space" title="A temple for the dedicated" />
          <View style={[styles.facilityGrid, !isMobile && { flexDirection: "row", flexWrap: "wrap" }]}>
            {(facilities.data ?? []).map((f) => (
              <FacilityCard key={f.id} f={f} width={isMobile ? "100%" : (contentMaxWidth - gutter * 2 - spacing.md) / 2} />
            ))}
          </View>
        </View>

        {/* ── FEATURED CLASSES (horizontal) ───────────────────────── */}
        <View style={[styles.sectionTight, { maxWidth: contentMaxWidth }]}>
          <View style={{ paddingHorizontal: gutter }}>
            <SectionHead
              eyebrow="Train"
              title="Signature classes"
              action="View all"
              onAction={() => router.push("/classes")}
            />
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: gutter, gap: spacing.md }}
          >
            {featuredClasses.map((c) => (
              <ClassCard key={c.id} item={c} width={cardW} />
            ))}
          </ScrollView>
        </View>

        {/* ── COACHES ─────────────────────────────────────────────── */}
        <View style={[styles.sectionTight, { maxWidth: contentMaxWidth }]}>
          <View style={{ paddingHorizontal: gutter }}>
            <SectionHead
              eyebrow="The Team"
              title="Coached by the best"
              action="Meet all"
              onAction={() => router.push("/trainers")}
            />
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: gutter, gap: spacing.md }}
          >
            {featuredTrainers.map((t) => (
              <TrainerCard key={t.id} item={t} width={trainerW} />
            ))}
          </ScrollView>
        </View>

        {/* ── MEMBERSHIP TEASER ───────────────────────────────────── */}
        <View style={[styles.section, { maxWidth: contentMaxWidth, paddingHorizontal: gutter }]}>
          <MembershipBanner plans={plans.data ?? []} />
        </View>

        {/* ── BESTSELLERS ─────────────────────────────────────────── */}
        {bestsellers.length > 0 && (
          <View style={[styles.sectionTight, { maxWidth: contentMaxWidth }]}>
            <View style={{ paddingHorizontal: gutter }}>
              <SectionHead
                eyebrow="Fuel"
                title="Member favourites"
                action="Shop all"
                onAction={() => router.push("/shop")}
              />
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: gutter, gap: spacing.md }}
            >
              {bestsellers.map((p) => (
                <ProductCard key={p.id} item={p} width={productW} />
              ))}
            </ScrollView>
          </View>
        )}

        {/* ── TESTIMONIALS ────────────────────────────────────────── */}
        <View style={[styles.section, { maxWidth: contentMaxWidth, paddingHorizontal: gutter }]}>
          <SectionHead eyebrow="Results" title="The proof is in our members" align={isDesktop ? "left" : "left"} />
          <View style={[!isMobile && { flexDirection: "row", flexWrap: "wrap", gap: spacing.md }]}>
            {(testimonials.data ?? []).map((t) => (
              <Card key={t.id} style={[styles.testimonial, !isMobile && { width: (contentMaxWidth - gutter * 2 - spacing.md * 2) / 3 }]}>
                <Stars rating={t.rating} size={14} />
                <Text style={styles.testimonialQuote}>"{t.quote}"</Text>
                <View style={styles.testimonialFooter}>
                  <Image source={{ uri: t.avatar }} style={styles.testimonialAvatar} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.testimonialName}>{t.name}</Text>
                    <Text style={styles.testimonialRole}>{t.role}</Text>
                  </View>
                  <Badge label={t.result} color={colors.success} small />
                </View>
              </Card>
            ))}
          </View>
        </View>

        {/* ── FINAL CTA ───────────────────────────────────────────── */}
        <View style={[styles.section, { maxWidth: contentMaxWidth, paddingHorizontal: gutter }]}>
          <View style={styles.finalCta}>
            <LinearGradient
              colors={[colors.gold + "22", "transparent"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
            <Text style={styles.finalEyebrow}>YOUR TRANSFORMATION STARTS TODAY</Text>
            <Text style={[styles.finalTitle, { fontSize: isMobile ? 30 : 44 }]}>
              Stop wishing.{"\n"}Start training.
            </Text>
            <Text style={styles.finalSub}>
              Book a complimentary facility tour and trial session. No pressure — just iron.
            </Text>
            <Button label="Claim Free Trial" size="lg" icon="flame" onPress={() => router.push("/plans")} />
          </View>
        </View>

        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
}

// ── Facility card ─────────────────────────────────────────────────────────
function FacilityCard({ f, width }: { f: any; width: number | string }) {
  return (
    <View style={[styles.facilityCard, { width: width as any }]}>
      <Image source={{ uri: f.image }} style={StyleSheet.absoluteFill} contentFit="cover" transition={300} />
      <LinearGradient colors={["transparent", "rgba(10,10,11,0.96)"]} style={StyleSheet.absoluteFill} />
      <View style={styles.facilityBody}>
        <View style={styles.facilityIcon}>
          <Ionicons name={f.icon} size={20} color={colors.gold} />
        </View>
        <Text style={styles.facilityName}>{f.name}</Text>
        <Text style={styles.facilityDesc}>{f.description}</Text>
      </View>
    </View>
  );
}

// ── Membership banner ─────────────────────────────────────────────────────
function MembershipBanner({ plans }: { plans: any[] }) {
  const { isMobile } = useLayout();
  const popular = plans.find((p) => p.highlight) ?? plans[1];
  if (!popular) return null;
  return (
    <Pressable onPress={() => router.push("/plans")} style={styles.memberBanner}>
      <LinearGradient
        colors={[colors.surfaceAlt, colors.surface]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={[styles.memberContent, !isMobile && { flexDirection: "row", alignItems: "center" }]}>
        <View style={{ flex: 1 }}>
          <Badge label="Most Popular" color={colors.gold} filled small />
          <Text style={styles.memberTitle}>The {popular.name} membership</Text>
          <Text style={styles.memberSub}>{popular.tagline}</Text>
          <View style={styles.memberPriceRow}>
            <Text style={styles.memberPrice}>{formatPrice(popular.priceMonthly)}</Text>
            <Text style={styles.memberPer}>/ month</Text>
          </View>
        </View>
        <View style={!isMobile ? { width: 200 } : { marginTop: spacing.md }}>
          <Button label="See all plans" icon="arrow-forward" full onPress={() => router.push("/plans")} />
        </View>
      </View>
    </Pressable>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────
export function Footer() {
  const { isMobile, contentMaxWidth, gutter } = useLayout();
  return (
    <View style={styles.footer}>
      <View style={{ maxWidth: contentMaxWidth, alignSelf: "center", width: "100%", paddingHorizontal: gutter }}>
        <View style={[styles.footerTop, !isMobile && { flexDirection: "row", justifyContent: "space-between" }]}>
          <View style={{ maxWidth: 320, marginBottom: isMobile ? spacing.lg : 0 }}>
            <View style={styles.footerBrand}>
              <View style={styles.footerLogo}>
                <Ionicons name="barbell" size={16} color={colors.black} />
              </View>
              <Text style={styles.footerBrandText}>
                IRON<Text style={{ color: colors.gold }}> & </Text>ASH
              </Text>
            </View>
            <Text style={styles.footerTagline}>
              Where ambition is forged into iron. A members-only performance club.
            </Text>
            <View style={styles.footerSocial}>
              {(["logo-instagram", "logo-tiktok", "logo-youtube", "logo-twitter"] as const).map((ic) => (
                <View key={ic} style={styles.socialBtn}>
                  <Ionicons name={ic} size={18} color={colors.textSoft} />
                </View>
              ))}
            </View>
          </View>
          <View style={[styles.footerLinks, !isMobile && { flexDirection: "row", gap: spacing.xxl }]}>
            <FooterCol title="Train" items={["Classes", "Trainers", "Schedule", "Recovery"]} />
            <FooterCol title="Club" items={["Membership", "Facilities", "Events", "Black Label"]} />
            <FooterCol title="Company" items={["About", "Careers", "Contact", "Press"]} />
          </View>
        </View>
        <View style={styles.footerBottom}>
          <Text style={styles.footerCopy}>© 2026 IRON & ASH. All rights reserved.</Text>
          <Text style={styles.footerCopy}>Privacy · Terms</Text>
        </View>
      </View>
    </View>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <View style={{ marginBottom: spacing.lg }}>
      <Text style={styles.footerColTitle}>{title}</Text>
      {items.map((i) => (
        <Text key={i} style={styles.footerLink}>
          {i}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg, overflow: "hidden" },
  announcement: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
    backgroundColor: colors.goldSoft,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  announcementText: { color: colors.goldBright, fontSize: fontSize.xs, fontWeight: fontWeight.semibold, textAlign: "center" },
  // Hero
  hero: { width: "100%", justifyContent: "flex-end", overflow: "hidden" },
  heroContent: { width: "100%", alignSelf: "center", paddingBottom: spacing.xxl },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    alignSelf: "flex-start",
    backgroundColor: "rgba(0,0,0,0.4)",
    borderWidth: 1,
    borderColor: colors.gold + "55",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: radius.pill,
    marginBottom: spacing.md,
  },
  heroBadgeDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.gold },
  heroBadgeText: { color: colors.goldBright, fontSize: fontSize.xs, fontWeight: fontWeight.bold, letterSpacing: tracking.wider },
  heroTitle: {
    color: colors.text,
    fontWeight: fontWeight.heavy,
    letterSpacing: tracking.tight,
    lineHeight: undefined,
    marginBottom: spacing.md,
  },
  heroSub: { color: colors.textSoft, fontSize: fontSize.lg, lineHeight: 26, marginBottom: spacing.lg },
  heroCtas: { flexDirection: "row", gap: spacing.md },
  // Sections
  section: { width: "100%", alignSelf: "center", paddingVertical: spacing.xl },
  sectionTight: { width: "100%", alignSelf: "center", paddingVertical: spacing.xl },
  statsRow: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
  },
  statItem: { flex: 1, alignItems: "center" },
  statDivider: { borderRightWidth: 1, borderRightColor: colors.hairline },
  // Facilities
  facilityGrid: { gap: spacing.md },
  facilityCard: {
    height: 220,
    borderRadius: radius.lg,
    overflow: "hidden",
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  facilityBody: { position: "absolute", bottom: 0, left: 0, right: 0, padding: spacing.lg },
  facilityIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: colors.goldSoft,
    borderWidth: 1,
    borderColor: colors.gold + "44",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
  },
  facilityName: { color: colors.text, fontSize: fontSize.xl, fontWeight: fontWeight.heavy, letterSpacing: tracking.tight },
  facilityDesc: { color: colors.textSoft, fontSize: fontSize.sm, marginTop: 4, lineHeight: 20 },
  // Member banner
  memberBanner: {
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.gold + "44",
    overflow: "hidden",
    padding: spacing.xl,
  },
  memberContent: { gap: spacing.sm },
  memberTitle: { color: colors.text, fontSize: fontSize.xxl, fontWeight: fontWeight.heavy, marginTop: spacing.sm, letterSpacing: tracking.tight },
  memberSub: { color: colors.textSoft, fontSize: fontSize.md, marginTop: 4 },
  memberPriceRow: { flexDirection: "row", alignItems: "baseline", gap: 6, marginTop: spacing.md },
  memberPrice: { color: colors.gold, fontSize: fontSize.xxxl, fontWeight: fontWeight.heavy },
  memberPer: { color: colors.textMuted, fontSize: fontSize.md },
  // Testimonials
  testimonial: { padding: spacing.lg, marginBottom: spacing.md },
  testimonialQuote: { color: colors.text, fontSize: fontSize.md, lineHeight: 24, marginVertical: spacing.md, fontStyle: "italic" },
  testimonialFooter: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  testimonialAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.surfaceAlt },
  testimonialName: { color: colors.text, fontSize: fontSize.sm, fontWeight: fontWeight.bold },
  testimonialRole: { color: colors.textMuted, fontSize: fontSize.xs },
  // Final CTA
  finalCta: {
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.gold + "33",
    backgroundColor: colors.surface,
    padding: spacing.xxl,
    alignItems: "center",
    overflow: "hidden",
  },
  finalEyebrow: { color: colors.gold, fontSize: fontSize.xs, fontWeight: fontWeight.bold, letterSpacing: tracking.widest, marginBottom: spacing.md },
  finalTitle: { color: colors.text, fontWeight: fontWeight.heavy, letterSpacing: tracking.tight, textAlign: "center", marginBottom: spacing.md },
  finalSub: { color: colors.textSoft, fontSize: fontSize.md, textAlign: "center", maxWidth: 440, marginBottom: spacing.lg, lineHeight: 22 },
  // Footer
  footer: { borderTopWidth: 1, borderTopColor: colors.border, paddingVertical: spacing.xxl, marginTop: spacing.xl, backgroundColor: colors.bgElevated },
  footerTop: {},
  footerBrand: { flexDirection: "row", alignItems: "center", gap: spacing.xs, marginBottom: spacing.md },
  footerLogo: { width: 28, height: 28, borderRadius: 8, backgroundColor: colors.gold, alignItems: "center", justifyContent: "center" },
  footerBrandText: { color: colors.text, fontSize: fontSize.lg, fontWeight: fontWeight.heavy, letterSpacing: tracking.wide },
  footerTagline: { color: colors.textMuted, fontSize: fontSize.sm, lineHeight: 20, marginBottom: spacing.md },
  footerSocial: { flexDirection: "row", gap: spacing.sm },
  socialBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  footerLinks: {},
  footerColTitle: { color: colors.text, fontSize: fontSize.sm, fontWeight: fontWeight.bold, letterSpacing: tracking.wide, marginBottom: spacing.sm, textTransform: "uppercase" },
  footerLink: { color: colors.textMuted, fontSize: fontSize.sm, marginBottom: spacing.xs },
  footerBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: colors.hairline,
    paddingTop: spacing.lg,
    marginTop: spacing.lg,
  },
  footerCopy: { color: colors.textFaint, fontSize: fontSize.xs },
});
