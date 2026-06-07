import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, fontSize, fontWeight } from "@/theme";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <View style={styles.root}>
      <Ionicons name="barbell-outline" size={56} color={colors.gold} />
      <Text style={styles.code}>404</Text>
      <Text style={styles.title}>Page not found</Text>
      <Text style={styles.sub}>Looks like this rep doesn't exist.</Text>
      <Button label="Back to home" icon="home" onPress={() => router.push("/")} style={{ marginTop: spacing.lg }} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg, alignItems: "center", justifyContent: "center", padding: spacing.xl },
  code: { color: colors.gold, fontSize: 56, fontWeight: fontWeight.heavy, marginTop: spacing.md },
  title: { color: colors.text, fontSize: fontSize.xxl, fontWeight: fontWeight.heavy },
  sub: { color: colors.textSoft, fontSize: fontSize.md, marginTop: spacing.xs },
});
