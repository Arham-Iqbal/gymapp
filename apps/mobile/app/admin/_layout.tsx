// Admin console shell. Web-only (writes; no offline fallback — §4, §20).
// Hidden: reachable only by typing /admin. Gated by staff login.
import React from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import { Slot } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, fontSize, fontWeight } from "@/theme";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { useAdmin } from "@/lib/adminStore";

export default function AdminLayout() {
  const authed = useAdmin((s) => s.authed);

  // Admin does live writes — not available in the offline native app.
  if (Platform.OS !== "web") {
    return (
      <View style={styles.offline}>
        <Ionicons name="cloud-offline-outline" size={48} color={colors.textMuted} />
        <Text style={styles.offlineTitle}>Admin is web-only</Text>
        <Text style={styles.offlineSub}>The staff console requires a live connection. Open it in a browser.</Text>
      </View>
    );
  }

  if (!authed) return <AdminLogin />;

  return <Slot />;
}

const styles = StyleSheet.create({
  offline: { flex: 1, backgroundColor: colors.bg, alignItems: "center", justifyContent: "center", padding: spacing.xl, gap: spacing.sm },
  offlineTitle: { color: colors.text, fontSize: fontSize.xl, fontWeight: fontWeight.heavy },
  offlineSub: { color: colors.textSoft, fontSize: fontSize.md, textAlign: "center", maxWidth: 320 },
});
