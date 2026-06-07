// Reusable admin UI atoms: panel, stat tile, toggle switch, bar chart.
import React from "react";
import { View, Text, Pressable, StyleSheet, StyleProp, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius, fontSize, fontWeight, tracking } from "@/theme";

export function Panel({
  title,
  subtitle,
  icon,
  children,
  style,
}: {
  title?: string;
  subtitle?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.panel, style]}>
      {title && (
        <View style={styles.panelHead}>
          {icon && (
            <View style={styles.panelIcon}>
              <Ionicons name={icon} size={16} color={colors.gold} />
            </View>
          )}
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={styles.panelTitle}>{title}</Text>
            {subtitle && <Text style={styles.panelSub}>{subtitle}</Text>}
          </View>
        </View>
      )}
      {children}
    </View>
  );
}

export function StatTile({
  label,
  value,
  delta,
  icon,
  positive = true,
}: {
  label: string;
  value: string;
  delta?: string;
  icon: keyof typeof Ionicons.glyphMap;
  positive?: boolean;
}) {
  return (
    <View style={styles.tile}>
      <View style={styles.tileTop}>
        <View style={styles.tileIcon}>
          <Ionicons name={icon} size={18} color={colors.gold} />
        </View>
        {delta && (
          <View style={[styles.delta, { backgroundColor: positive ? colors.successSoft : colors.dangerSoft }]}>
            <Ionicons name={positive ? "trending-up" : "trending-down"} size={11} color={positive ? colors.success : colors.danger} />
            <Text style={[styles.deltaText, { color: positive ? colors.success : colors.danger }]}>{delta}</Text>
          </View>
        )}
      </View>
      <Text style={styles.tileValue}>{value}</Text>
      <Text style={styles.tileLabel}>{label}</Text>
    </View>
  );
}

export function Toggle({
  value,
  onChange,
  label,
  description,
  danger,
  icon,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
  danger?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
}) {
  const on = value;
  const activeColor = danger ? colors.danger : colors.gold;
  return (
    <Pressable onPress={() => onChange(!value)} style={styles.toggleRow}>
      {icon && (
        <View style={[styles.toggleIcon, on && { backgroundColor: activeColor + "1A", borderColor: activeColor + "44" }]}>
          <Ionicons name={icon} size={16} color={on ? activeColor : colors.textMuted} />
        </View>
      )}
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={styles.toggleLabel}>{label}</Text>
        {description && <Text style={styles.toggleDesc}>{description}</Text>}
      </View>
      <View style={[styles.switch, on && { backgroundColor: activeColor }]}>
        <View style={[styles.knob, on && styles.knobOn]} />
      </View>
    </Pressable>
  );
}

// Hand-built horizontal bar chart from View widths (§19).
export function BarChart({ data, color = colors.gold }: { data: { label: string; value: number }[]; color?: string }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <View style={{ gap: spacing.sm }}>
      {data.map((d) => (
        <View key={d.label} style={styles.barRow}>
          <Text style={styles.barLabel}>{d.label}</Text>
          <View style={styles.barTrack}>
            <View style={[styles.barFill, { width: `${(d.value / max) * 100}%`, backgroundColor: color }]} />
          </View>
          <Text style={styles.barValue}>{d.value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg },
  panelHead: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginBottom: spacing.md },
  panelIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: colors.goldSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  panelTitle: { color: colors.text, fontSize: fontSize.lg, fontWeight: fontWeight.bold, letterSpacing: tracking.tight },
  panelSub: { color: colors.textMuted, fontSize: fontSize.xs, marginTop: 1 },
  tile: { flex: 1, minWidth: 150, backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.md },
  tileTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.sm },
  tileIcon: { width: 34, height: 34, borderRadius: 10, backgroundColor: colors.goldSoft, alignItems: "center", justifyContent: "center" },
  delta: { flexDirection: "row", alignItems: "center", gap: 3, paddingHorizontal: 7, paddingVertical: 3, borderRadius: radius.pill },
  deltaText: { fontSize: 10, fontWeight: fontWeight.bold },
  tileValue: { color: colors.text, fontSize: fontSize.xxl, fontWeight: fontWeight.heavy, letterSpacing: tracking.tight },
  tileLabel: { color: colors.textMuted, fontSize: fontSize.xs, marginTop: 2, textTransform: "uppercase", letterSpacing: tracking.wide },
  toggleRow: { flexDirection: "row", alignItems: "center", gap: spacing.md, paddingVertical: spacing.sm },
  toggleIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  toggleLabel: { color: colors.text, fontSize: fontSize.md, fontWeight: fontWeight.semibold },
  toggleDesc: { color: colors.textMuted, fontSize: fontSize.xs, marginTop: 1 },
  switch: { width: 46, height: 28, borderRadius: 14, backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.border, padding: 3, justifyContent: "center" },
  knob: { width: 20, height: 20, borderRadius: 10, backgroundColor: colors.textMuted },
  knobOn: { backgroundColor: colors.black, alignSelf: "flex-end" },
  barRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  barLabel: { color: colors.textSoft, fontSize: fontSize.xs, width: 38 },
  barTrack: { flex: 1, height: 10, backgroundColor: colors.surfaceAlt, borderRadius: radius.pill, overflow: "hidden" },
  barFill: { height: "100%", borderRadius: radius.pill },
  barValue: { color: colors.text, fontSize: fontSize.xs, fontWeight: fontWeight.bold, width: 44, textAlign: "right" },
});
