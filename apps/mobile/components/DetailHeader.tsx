// Floating back button + optional action for detail screens.
import React from "react";
import { View, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors, spacing } from "@/theme";

export function DetailHeader({
  onAction,
  actionIcon,
  actionActive,
}: {
  onAction?: () => void;
  actionIcon?: keyof typeof Ionicons.glyphMap;
  actionActive?: boolean;
}) {
  return (
    <SafeAreaView edges={["top"]} style={styles.wrap} pointerEvents="box-none">
      <View style={styles.row} pointerEvents="box-none">
        <Pressable
          onPress={() => (router.canGoBack() ? router.back() : router.push("/"))}
          style={styles.btn}
          hitSlop={8}
        >
          <Ionicons name="chevron-back" size={22} color={colors.text} />
        </Pressable>
        {actionIcon && (
          <Pressable onPress={onAction} style={styles.btn} hitSlop={8}>
            <Ionicons name={actionIcon} size={20} color={actionActive ? colors.gold : colors.text} />
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrap: { position: "absolute", top: 0, left: 0, right: 0, zIndex: 20 },
  row: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: spacing.md, paddingTop: spacing.xs },
  btn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
});
