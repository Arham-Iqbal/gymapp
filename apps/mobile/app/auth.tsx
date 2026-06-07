// Public auth — sign in / join. Member-facing only. No admin role here (§20).
import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet, TextInput, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { colors, spacing, radius, fontSize, fontWeight, tracking, webNoOutline, useLayout } from "@/theme";
import { Button } from "@/components/ui";
import { DetailHeader } from "@/components/DetailHeader";
import { useAuth } from "@/lib/store";

export default function Auth() {
  const params = useLocalSearchParams<{ plan?: string }>();
  const { isMobile } = useLayout();
  const login = useAuth((s) => s.login);
  const signup = useAuth((s) => s.signup);
  const [mode, setMode] = useState<"signin" | "join">(params.plan ? "join" : "signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = () => {
    if (mode === "join") {
      signup(name || email.split("@")[0], email || "member@ironandash.com", params.plan || "Performance");
    } else {
      login(email || "member@ironandash.com", name);
    }
    if (router.canGoBack()) router.back();
    else router.push("/profile");
  };

  return (
    <SafeAreaView edges={["top"]} style={styles.safe}>
      <DetailHeader />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={[styles.card, { maxWidth: 440 }]}>
          <View style={styles.logoMark}>
            <Ionicons name="barbell" size={26} color={colors.black} />
          </View>
          <Text style={styles.brand}>
            IRON<Text style={{ color: colors.gold }}> & </Text>ASH
          </Text>
          <Text style={styles.title}>{mode === "join" ? "Become a member" : "Welcome back"}</Text>
          <Text style={styles.sub}>
            {mode === "join"
              ? params.plan
                ? `You're joining the ${params.plan} tier.`
                : "Start your journey today."
              : "Sign in to access your training."}
          </Text>

          <View style={styles.form}>
            {mode === "join" && (
              <Field icon="person-outline" placeholder="Full name" value={name} onChange={setName} />
            )}
            <Field icon="mail-outline" placeholder="Email address" value={email} onChange={setEmail} keyboardType="email-address" />
            <Field icon="lock-closed-outline" placeholder="Password" value={password} onChange={setPassword} secure />
          </View>

          <Button label={mode === "join" ? "Create account" : "Sign in"} full size="lg" onPress={submit} style={{ marginTop: spacing.md }} />

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          <Button label="Continue with Apple" variant="secondary" icon="logo-apple" full onPress={submit} style={{ marginBottom: spacing.sm }} />
          <Button label="Continue with Google" variant="secondary" icon="logo-google" full onPress={submit} />

          <Pressable onPress={() => setMode(mode === "join" ? "signin" : "join")} style={styles.switchRow}>
            <Text style={styles.switchText}>
              {mode === "join" ? "Already a member? " : "New here? "}
              <Text style={{ color: colors.gold, fontWeight: fontWeight.bold }}>{mode === "join" ? "Sign in" : "Join now"}</Text>
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Field({
  icon,
  placeholder,
  value,
  onChange,
  secure,
  keyboardType,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  secure?: boolean;
  keyboardType?: any;
}) {
  return (
    <View style={styles.field}>
      <Ionicons name={icon} size={18} color={colors.textMuted} />
      <TextInput
        style={[styles.input, webNoOutline]}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        value={value}
        onChangeText={onChange}
        secureTextEntry={secure}
        keyboardType={keyboardType}
        autoCapitalize={keyboardType === "email-address" ? "none" : "words"}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg, overflow: "hidden" },
  scroll: { flexGrow: 1, alignItems: "center", justifyContent: "center", padding: spacing.lg, paddingTop: 80 },
  card: { width: "100%", alignItems: "center" },
  logoMark: { width: 52, height: 52, borderRadius: 14, backgroundColor: colors.gold, alignItems: "center", justifyContent: "center", marginBottom: spacing.md },
  brand: { color: colors.text, fontSize: fontSize.xl, fontWeight: fontWeight.heavy, letterSpacing: tracking.wider },
  title: { color: colors.text, fontSize: fontSize.xxl, fontWeight: fontWeight.heavy, marginTop: spacing.lg },
  sub: { color: colors.textSoft, fontSize: fontSize.md, marginTop: spacing.xs, textAlign: "center" },
  form: { width: "100%", gap: spacing.sm, marginTop: spacing.xl },
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    height: 52,
  },
  input: { flex: 1, color: colors.text, fontSize: fontSize.md, height: "100%" },
  divider: { flexDirection: "row", alignItems: "center", gap: spacing.md, marginVertical: spacing.lg, width: "100%" },
  dividerLine: { flex: 1, height: 1, backgroundColor: colors.hairline },
  dividerText: { color: colors.textMuted, fontSize: fontSize.sm },
  switchRow: { marginTop: spacing.lg },
  switchText: { color: colors.textSoft, fontSize: fontSize.md },
});
