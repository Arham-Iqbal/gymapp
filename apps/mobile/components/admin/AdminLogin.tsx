// Staff login — dark, full-screen, "Authorized personnel only" (§20).
// Validates BOTH email and password against env (not a lone password field).
import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors, spacing, radius, fontSize, fontWeight, tracking, webNoOutline } from "@/theme";
import { Button } from "@/components/ui";
import { useAdmin } from "@/lib/adminStore";

export function AdminLogin() {
  const login = useAdmin((s) => s.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const submit = () => {
    const ok = login(email, password);
    if (!ok) setError(true);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.center}>
        <View style={styles.card}>
          <View style={styles.badge}>
            <Ionicons name="shield-checkmark" size={28} color={colors.gold} />
          </View>
          <Text style={styles.title}>Staff Console</Text>
          <Text style={styles.sub}>IRON & ASH · Authorized personnel only</Text>

          <View style={styles.form}>
            <View style={[styles.field, error && styles.fieldError]}>
              <Ionicons name="mail-outline" size={18} color={colors.textMuted} />
              <TextInput
                style={[styles.input, webNoOutline]}
                placeholder="Staff email"
                placeholderTextColor={colors.textMuted}
                value={email}
                onChangeText={(v) => {
                  setEmail(v);
                  setError(false);
                }}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>
            <View style={[styles.field, error && styles.fieldError]}>
              <Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} />
              <TextInput
                style={[styles.input, webNoOutline]}
                placeholder="Password"
                placeholderTextColor={colors.textMuted}
                value={password}
                onChangeText={(v) => {
                  setPassword(v);
                  setError(false);
                }}
                secureTextEntry
                onSubmitEditing={submit}
              />
            </View>

            {error && (
              <View style={styles.errorRow}>
                <Ionicons name="alert-circle" size={15} color={colors.danger} />
                <Text style={styles.errorText}>Invalid credentials. Access denied.</Text>
              </View>
            )}

            <Button label="Authenticate" full size="lg" icon="key" onPress={submit} style={{ marginTop: spacing.sm }} />
          </View>

          <Text style={styles.notice}>
            This area is monitored. Unauthorized access is prohibited and logged.
          </Text>
          <Text style={styles.hint}>Demo · admin@ironandash.com / ironclad2024</Text>
          <Text style={styles.back} onPress={() => router.push("/")}>
            ← Return to site
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.black },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: spacing.lg },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    alignItems: "center",
  },
  badge: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: colors.goldSoft,
    borderWidth: 1,
    borderColor: colors.gold + "44",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  title: { color: colors.text, fontSize: fontSize.xxl, fontWeight: fontWeight.heavy, letterSpacing: tracking.tight },
  sub: { color: colors.gold, fontSize: fontSize.sm, marginTop: 4, letterSpacing: tracking.wide, textTransform: "uppercase", fontWeight: fontWeight.semibold },
  form: { width: "100%", gap: spacing.sm, marginTop: spacing.xl },
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.bgElevated,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    height: 52,
  },
  fieldError: { borderColor: colors.danger + "88" },
  input: { flex: 1, color: colors.text, fontSize: fontSize.md, height: "100%" },
  errorRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  errorText: { color: colors.danger, fontSize: fontSize.sm },
  notice: { color: colors.textMuted, fontSize: fontSize.xs, textAlign: "center", marginTop: spacing.lg, lineHeight: 16 },
  hint: { color: colors.textFaint, fontSize: fontSize.xs, textAlign: "center", marginTop: spacing.sm },
  back: { color: colors.textSoft, fontSize: fontSize.sm, marginTop: spacing.lg, fontWeight: fontWeight.semibold },
});
