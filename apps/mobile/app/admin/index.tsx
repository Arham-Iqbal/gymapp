// Admin dashboard — overview, app controls, members, bookings, content.
// The App Controls panel writes live settings that the public app reads.
import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView, TextInput, ActivityIndicator } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors, spacing, radius, fontSize, fontWeight, tracking, formatPrice, webNoOutline, useLayout } from "@/theme";
import { Panel, StatTile, Toggle, BarChart } from "@/components/admin/AdminUI";
import { Badge, Button } from "@/components/ui";
import { useAdmin } from "@/lib/adminStore";
import {
  useAdminStats,
  useAdminMembers,
  useAdminBookings,
  useAdminSettings,
  useRevenueSeries,
  useUpdateSettings,
} from "@/lib/adminHooks";
import { usePlans } from "@/lib/hooks";

type Tab = "overview" | "controls" | "members" | "bookings";

const NAV: { id: Tab; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { id: "overview", label: "Overview", icon: "grid-outline" },
  { id: "controls", label: "App Controls", icon: "options-outline" },
  { id: "members", label: "Members", icon: "people-outline" },
  { id: "bookings", label: "Bookings", icon: "calendar-outline" },
];

export default function AdminDashboard() {
  const { isMobile } = useLayout();
  const logout = useAdmin((s) => s.logout);
  const [tab, setTab] = useState<Tab>("overview");

  return (
    <View style={styles.root}>
      <View style={[styles.shell, !isMobile && { flexDirection: "row" }]}>
        {/* Sidebar (desktop) / top tabs (mobile) */}
        {!isMobile ? (
          <View style={styles.sidebar}>
            <View style={styles.brandRow}>
              <View style={styles.brandLogo}>
                <Ionicons name="barbell" size={16} color={colors.black} />
              </View>
              <View>
                <Text style={styles.brandText}>IRON & ASH</Text>
                <Text style={styles.brandSub}>Staff Console</Text>
              </View>
            </View>
            <View style={{ gap: 4, marginTop: spacing.xl }}>
              {NAV.map((n) => (
                <Pressable key={n.id} onPress={() => setTab(n.id)} style={[styles.navItem, tab === n.id && styles.navItemActive]}>
                  <Ionicons name={n.icon} size={18} color={tab === n.id ? colors.gold : colors.textMuted} />
                  <Text style={[styles.navLabel, tab === n.id && { color: colors.text }]}>{n.label}</Text>
                </Pressable>
              ))}
            </View>
            <View style={{ marginTop: "auto", gap: 4 }}>
              <Pressable onPress={() => router.push("/")} style={styles.navItem}>
                <Ionicons name="open-outline" size={18} color={colors.textMuted} />
                <Text style={styles.navLabel}>View site</Text>
              </Pressable>
              <Pressable onPress={logout} style={styles.navItem}>
                <Ionicons name="log-out-outline" size={18} color={colors.danger} />
                <Text style={[styles.navLabel, { color: colors.danger }]}>Sign out</Text>
              </Pressable>
            </View>
          </View>
        ) : null}

        {/* Main content */}
        <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {isMobile && (
            <View style={styles.mobileHeader}>
              <Text style={styles.pageTitle}>Staff Console</Text>
              <Pressable onPress={logout} style={styles.signOutBtn}>
                <Ionicons name="log-out-outline" size={20} color={colors.danger} />
              </Pressable>
            </View>
          )}

          {isMobile && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.xs, paddingBottom: spacing.md }}>
              {NAV.map((n) => (
                <Pressable key={n.id} onPress={() => setTab(n.id)} style={[styles.mobileTab, tab === n.id && styles.mobileTabActive]}>
                  <Ionicons name={n.icon} size={15} color={tab === n.id ? colors.black : colors.textSoft} />
                  <Text style={[styles.mobileTabText, tab === n.id && { color: colors.black, fontWeight: fontWeight.bold }]}>{n.label}</Text>
                </Pressable>
              ))}
            </ScrollView>
          )}

          {tab === "overview" && <OverviewTab />}
          {tab === "controls" && <ControlsTab />}
          {tab === "members" && <MembersTab />}
          {tab === "bookings" && <BookingsTab />}
        </ScrollView>
      </View>
    </View>
  );
}

// ── Overview ──────────────────────────────────────────────────────────────
function OverviewTab() {
  const { isMobile } = useLayout();
  const stats = useAdminStats();
  const revenue = useRevenueSeries();

  if (stats.isLoading) return <Loading />;
  const s = stats.data;

  return (
    <View style={{ gap: spacing.lg }}>
      {!isMobile && <Text style={styles.pageTitle}>Overview</Text>}
      <View style={styles.tileGrid}>
        <StatTile label="Total members" value={s ? s.members.toLocaleString() : "—"} delta="+8.2%" icon="people" />
        <StatTile label="Active today" value={s ? String(s.activeToday) : "—"} delta="+12%" icon="pulse" />
        <StatTile label="Revenue (mo)" value={s ? formatPrice(s.revenueMonth) : "—"} delta="+5.4%" icon="cash" />
        <StatTile label="Retention" value={s ? `${s.retention}%` : "—"} delta="+1.1%" icon="heart" />
      </View>

      <View style={[!isMobile && { flexDirection: "row", gap: spacing.lg }]}>
        <Panel title="Revenue — last 6 months" subtitle="Membership + retail" icon="bar-chart-outline" style={[{ marginBottom: isMobile ? spacing.lg : 0 }, !isMobile && { flex: 2 }]}>
          {revenue.data ? <BarChart data={revenue.data} /> : <Loading small />}
        </Panel>
        <Panel title="Today" subtitle="Live operations" icon="today-outline" style={!isMobile ? { flex: 1 } : undefined}>
          <View style={{ gap: spacing.md }}>
            <MiniStat icon="calendar" label="Classes scheduled" value={s ? String(s.classesToday) : "—"} />
            <MiniStat icon="person-add" label="New signups" value={s ? String(s.newSignups) : "—"} />
            <MiniStat icon="speedometer" label="Floor occupancy" value={s ? `${s.occupancy}%` : "—"} />
            <MiniStat icon="checkmark-done" label="Bookings this week" value={s ? String(s.bookingsWeek) : "—"} />
          </View>
        </Panel>
      </View>
    </View>
  );
}

function MiniStat({ icon, label, value }: { icon: keyof typeof Ionicons.glyphMap; label: string; value: string }) {
  return (
    <View style={styles.miniStat}>
      <View style={styles.miniStatIcon}>
        <Ionicons name={icon} size={15} color={colors.gold} />
      </View>
      <Text style={styles.miniStatLabel}>{label}</Text>
      <Text style={styles.miniStatValue}>{value}</Text>
    </View>
  );
}

// ── App Controls (the functions that control the app) ─────────────────────
function ControlsTab() {
  const { isMobile } = useLayout();
  const settings = useAdminSettings();
  const update = useUpdateSettings();
  const plans = usePlans();
  const [draft, setDraft] = useState<string | null>(null);
  const [discountDraft, setDiscountDraft] = useState<string | null>(null);

  if (settings.isLoading || !settings.data) return <Loading />;
  const s = settings.data;
  const patch = (p: Parameters<typeof update.mutate>[0]) => update.mutate(p);

  return (
    <View style={{ gap: spacing.lg }}>
      {!isMobile && (
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <Text style={styles.pageTitle}>App Controls</Text>
          {update.isPending && <Text style={styles.savingText}>Saving…</Text>}
        </View>
      )}
      <Text style={styles.controlsIntro}>
        These switches control the live app and website in real time. Changes apply to every member instantly.
      </Text>

      <Panel title="Operational toggles" subtitle="Open or pause core features" icon="power-outline">
        <Toggle
          icon="calendar"
          label="Class bookings"
          description="Allow members to reserve class spots"
          value={s.bookingsOpen}
          onChange={(v) => patch({ bookingsOpen: v })}
        />
        <Divider />
        <Toggle
          icon="bag-handle"
          label="Online store"
          description="Show the shop and accept orders"
          value={s.shopOpen}
          onChange={(v) => patch({ shopOpen: v })}
        />
        <Divider />
        <Toggle
          icon="construct"
          label="Maintenance mode"
          description="Show a maintenance banner across the app"
          value={s.maintenanceMode}
          onChange={(v) => patch({ maintenanceMode: v })}
          danger
        />
      </Panel>

      <Panel title="Announcement banner" subtitle="Broadcast a message at the top of the app" icon="megaphone-outline">
        <Toggle
          icon="notifications"
          label="Show announcement"
          value={s.announcementActive}
          onChange={(v) => patch({ announcementActive: v })}
        />
        <View style={styles.inputWrap}>
          <TextInput
            style={[styles.textInput, webNoOutline]}
            placeholder="e.g. New HYROX classes now live — book your spot!"
            placeholderTextColor={colors.textMuted}
            value={draft ?? s.announcement}
            onChangeText={setDraft}
            multiline
          />
          <Button
            label="Update message"
            size="sm"
            variant="secondary"
            onPress={() => {
              patch({ announcement: draft ?? s.announcement });
              setDraft(null);
            }}
            style={{ marginTop: spacing.sm, alignSelf: "flex-start" }}
          />
        </View>
      </Panel>

      <Panel title="Membership promotion" subtitle="Drive new signups with a live discount" icon="pricetag-outline">
        <Text style={styles.fieldLabel}>First-3-months discount (%)</Text>
        <View style={styles.discountRow}>
          {[0, 10, 15, 20, 25].map((pct) => (
            <Pressable
              key={pct}
              onPress={() => patch({ joinDiscountPct: pct })}
              style={[styles.pctBtn, s.joinDiscountPct === pct && styles.pctBtnActive]}
            >
              <Text style={[styles.pctText, s.joinDiscountPct === pct && { color: colors.black, fontWeight: fontWeight.bold }]}>
                {pct === 0 ? "Off" : `${pct}%`}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={[styles.fieldLabel, { marginTop: spacing.lg }]}>Featured plan</Text>
        <View style={styles.discountRow}>
          {(plans.data ?? []).map((p) => (
            <Pressable
              key={p.id}
              onPress={() => patch({ featuredPlanId: p.id })}
              style={[styles.pctBtn, s.featuredPlanId === p.id && styles.pctBtnActive]}
            >
              <Text style={[styles.pctText, s.featuredPlanId === p.id && { color: colors.black, fontWeight: fontWeight.bold }]}>{p.name}</Text>
            </Pressable>
          ))}
        </View>
      </Panel>

      {update.isError && (
        <View style={styles.errorBanner}>
          <Ionicons name="warning" size={16} color={colors.danger} />
          <Text style={styles.errorBannerText}>Couldn't reach the server. Changes need a live connection.</Text>
        </View>
      )}
    </View>
  );
}

// ── Members ───────────────────────────────────────────────────────────────
function MembersTab() {
  const { isMobile } = useLayout();
  const members = useAdminMembers();
  const [q, setQ] = useState("");
  if (members.isLoading) return <Loading />;
  const filtered = (members.data ?? []).filter(
    (m) => m.name.toLowerCase().includes(q.toLowerCase()) || m.email.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <View style={{ gap: spacing.lg }}>
      {!isMobile && <Text style={styles.pageTitle}>Members ({members.data?.length ?? 0})</Text>}
      <View style={styles.searchField}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <TextInput
          style={[styles.searchInput, webNoOutline]}
          placeholder="Search members…"
          placeholderTextColor={colors.textMuted}
          value={q}
          onChangeText={setQ}
        />
      </View>
      <Panel>
        <View style={{ gap: spacing.xs }}>
          {filtered.map((m) => (
            <View key={m.id} style={[styles.memberRow, !isMobile && { paddingVertical: spacing.sm }]}>
              <Image source={{ uri: m.avatar }} style={styles.memberAvatar} contentFit="cover" />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.memberName} numberOfLines={1}>{m.name}</Text>
                <Text style={styles.memberEmail} numberOfLines={1}>{m.email}</Text>
              </View>
              {!isMobile && <Text style={styles.memberPlan}>{m.plan}</Text>}
              <StatusBadge status={m.status} />
            </View>
          ))}
        </View>
      </Panel>
    </View>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = { active: colors.success, frozen: colors.info, trial: colors.warning };
  return <Badge label={status} color={map[status] ?? colors.textMuted} small />;
}

// ── Bookings ──────────────────────────────────────────────────────────────
function BookingsTab() {
  const { isMobile } = useLayout();
  const bookings = useAdminBookings();
  if (bookings.isLoading) return <Loading />;

  return (
    <View style={{ gap: spacing.lg }}>
      {!isMobile && <Text style={styles.pageTitle}>Bookings</Text>}
      <Panel>
        <View style={{ gap: spacing.xs }}>
          {(bookings.data ?? []).map((b) => (
            <View key={b.id} style={styles.bookingRow}>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.bookingClass} numberOfLines={1}>{b.className}</Text>
                <Text style={styles.bookingMeta} numberOfLines={1}>
                  {b.member} · {b.trainer} · {b.time}
                </Text>
              </View>
              <StatusBadge status={b.status === "confirmed" ? "active" : b.status === "waitlist" ? "trial" : "frozen"} />
            </View>
          ))}
        </View>
      </Panel>
    </View>
  );
}

function Divider() {
  return <View style={styles.hr} />;
}

function Loading({ small }: { small?: boolean }) {
  return (
    <View style={{ padding: small ? spacing.lg : spacing.xxl, alignItems: "center" }}>
      <ActivityIndicator color={colors.gold} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  shell: { flex: 1 },
  sidebar: {
    width: 240,
    backgroundColor: colors.bgElevated,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  brandRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  brandLogo: { width: 32, height: 32, borderRadius: 9, backgroundColor: colors.gold, alignItems: "center", justifyContent: "center" },
  brandText: { color: colors.text, fontSize: fontSize.md, fontWeight: fontWeight.heavy, letterSpacing: tracking.wide },
  brandSub: { color: colors.gold, fontSize: 10, textTransform: "uppercase", letterSpacing: tracking.wide },
  navItem: { flexDirection: "row", alignItems: "center", gap: spacing.sm, paddingVertical: spacing.sm, paddingHorizontal: spacing.sm, borderRadius: radius.md },
  navItemActive: { backgroundColor: colors.surface },
  navLabel: { color: colors.textMuted, fontSize: fontSize.md, fontWeight: fontWeight.medium },
  content: { padding: spacing.lg, maxWidth: 1100, width: "100%", alignSelf: "center", paddingBottom: spacing.xxxl },
  mobileHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: spacing.md },
  signOutBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.dangerSoft, alignItems: "center", justifyContent: "center" },
  mobileTab: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingVertical: 8,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  mobileTabActive: { backgroundColor: colors.gold, borderColor: colors.gold },
  mobileTabText: { color: colors.textSoft, fontSize: fontSize.sm, fontWeight: fontWeight.semibold },
  pageTitle: { color: colors.text, fontSize: fontSize.xxl, fontWeight: fontWeight.heavy, letterSpacing: tracking.tight },
  savingText: { color: colors.gold, fontSize: fontSize.sm, fontWeight: fontWeight.semibold },
  tileGrid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
  miniStat: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  miniStatIcon: { width: 30, height: 30, borderRadius: 9, backgroundColor: colors.goldSoft, alignItems: "center", justifyContent: "center" },
  miniStatLabel: { color: colors.textSoft, fontSize: fontSize.sm, flex: 1 },
  miniStatValue: { color: colors.text, fontSize: fontSize.lg, fontWeight: fontWeight.heavy },
  controlsIntro: { color: colors.textSoft, fontSize: fontSize.md, lineHeight: 22 },
  hr: { height: 1, backgroundColor: colors.hairline, marginVertical: spacing.xs },
  inputWrap: { marginTop: spacing.md },
  textInput: {
    backgroundColor: colors.bgElevated,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    color: colors.text,
    fontSize: fontSize.md,
    minHeight: 56,
  },
  fieldLabel: { color: colors.textSoft, fontSize: fontSize.sm, fontWeight: fontWeight.semibold, marginBottom: spacing.sm },
  discountRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  pctBtn: { paddingVertical: 8, paddingHorizontal: spacing.md, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.bgElevated },
  pctBtnActive: { backgroundColor: colors.gold, borderColor: colors.gold },
  pctText: { color: colors.textSoft, fontSize: fontSize.sm },
  errorBanner: { flexDirection: "row", alignItems: "center", gap: spacing.sm, backgroundColor: colors.dangerSoft, padding: spacing.md, borderRadius: radius.md },
  errorBannerText: { color: colors.danger, fontSize: fontSize.sm, flex: 1 },
  searchField: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    height: 48,
  },
  searchInput: { flex: 1, color: colors.text, fontSize: fontSize.md, height: "100%" },
  memberRow: { flexDirection: "row", alignItems: "center", gap: spacing.md, paddingVertical: spacing.xs },
  memberAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.surfaceAlt },
  memberName: { color: colors.text, fontSize: fontSize.md, fontWeight: fontWeight.semibold },
  memberEmail: { color: colors.textMuted, fontSize: fontSize.sm },
  memberPlan: { color: colors.textSoft, fontSize: fontSize.sm, width: 100 },
  bookingRow: { flexDirection: "row", alignItems: "center", gap: spacing.md, paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.hairline },
  bookingClass: { color: colors.text, fontSize: fontSize.md, fontWeight: fontWeight.semibold },
  bookingMeta: { color: colors.textMuted, fontSize: fontSize.sm, marginTop: 1 },
});
