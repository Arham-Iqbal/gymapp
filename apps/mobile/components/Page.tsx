// Standard page wrapper: top safe-area, scrollable, centered max-width content,
// bottom padding with the Math.max(insets.bottom, FLOOR) rule (§14-16).
import React from "react";
import { ScrollView, View, StyleSheet, RefreshControl } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, spacing, useLayout } from "@/theme";

interface PageProps {
  children: React.ReactNode;
  scroll?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
  maxWidth?: boolean;
  padded?: boolean;
}

export function Page({
  children,
  scroll = true,
  refreshing,
  onRefresh,
  maxWidth = true,
  padded = false,
}: PageProps) {
  const insets = useSafeAreaInsets();
  const { isMobile, contentMaxWidth, gutter } = useLayout();
  const bottomPad = 90 + Math.max(insets.bottom, 12);

  const inner = (
    <View
      style={[
        maxWidth && { width: "100%", maxWidth: contentMaxWidth, alignSelf: "center" },
        padded && { paddingHorizontal: gutter },
      ]}
    >
      {children}
    </View>
  );

  if (!scroll) {
    return (
      <SafeAreaView edges={["top"]} style={styles.safe}>
        {inner}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["top"]} style={styles.safe}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: isMobile ? bottomPad : spacing.xxxl }}
        refreshControl={
          onRefresh ? (
            <RefreshControl
              refreshing={!!refreshing}
              onRefresh={onRefresh}
              tintColor={colors.gold}
              colors={[colors.gold]}
            />
          ) : undefined
        }
      >
        {inner}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
    overflow: "hidden", // kill accidental horizontal scroll on web (§15)
  },
});
