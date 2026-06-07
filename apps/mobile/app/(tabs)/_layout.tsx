// Custom bottom tab bar (playbook §14). Works on APK AND mobile browser.
// Desktop hides it (top navbar takes over). Floor of 12 even when inset=0.
import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { colors, spacing, fontSize, fontWeight, tracking, useLayout } from "@/theme";
import { useCart } from "@/lib/store";

const TABS: { name: string; label: string; icon: keyof typeof Ionicons.glyphMap; activeIcon: keyof typeof Ionicons.glyphMap }[] = [
  { name: "index", label: "Home", icon: "home-outline", activeIcon: "home" },
  { name: "classes", label: "Classes", icon: "flame-outline", activeIcon: "flame" },
  { name: "plans", label: "Membership", icon: "diamond-outline", activeIcon: "diamond" },
  { name: "shop", label: "Shop", icon: "bag-outline", activeIcon: "bag" },
  { name: "profile", label: "Profile", icon: "person-outline", activeIcon: "person" },
];

function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const { isMobile } = useLayout();
  const insets = useSafeAreaInsets();
  const cartCount = useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0));
  if (!isMobile) return null;

  const bottomPad = Math.max(insets.bottom, 12);

  return (
    <View style={[styles.barWrap, { paddingBottom: bottomPad }]}>
      <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
      <View style={styles.barInner}>
        {state.routes.map((route, index) => {
          const meta = TABS.find((t) => t.name === route.name);
          if (!meta) return null;
          const focused = state.index === index;
          const showCart = route.name === "shop" && cartCount > 0;

          const onPress = () => {
            if (Platform.OS !== "web") Haptics.selectionAsync();
            const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
          };

          return (
            <Pressable key={route.key} onPress={onPress} style={styles.tab} hitSlop={6}>
              <View>
                <Ionicons
                  name={focused ? meta.activeIcon : meta.icon}
                  size={23}
                  color={focused ? colors.gold : colors.textMuted}
                />
                {showCart && (
                  <View style={styles.cartDot}>
                    <Text style={styles.cartDotText}>{cartCount}</Text>
                  </View>
                )}
              </View>
              <Text style={[styles.tabLabel, { color: focused ? colors.gold : colors.textMuted }]}>{meta.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs tabBar={(p) => <CustomTabBar {...p} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="classes" />
      <Tabs.Screen name="plans" />
      <Tabs.Screen name="shop" />
      <Tabs.Screen name="profile" />
      <Tabs.Screen name="trainers" options={{ href: null }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  barWrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(13,13,16,0.86)",
    borderTopWidth: 1,
    borderTopColor: colors.border,
    overflow: "hidden",
  },
  barInner: { flexDirection: "row", paddingTop: 10 },
  tab: { flex: 1, alignItems: "center", justifyContent: "center", gap: 4 },
  tabLabel: { fontSize: 10, fontWeight: fontWeight.semibold, letterSpacing: tracking.wide },
  cartDot: {
    position: "absolute",
    top: -6,
    right: -10,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.gold,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
  },
  cartDotText: { color: colors.black, fontSize: 9, fontWeight: fontWeight.heavy },
});
