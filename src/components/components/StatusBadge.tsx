import { View, Text, StyleSheet } from "react-native";
import { colors, radius, spacing } from "@/theme/colors";

interface Props {
  status: "safe" | "triggered" | "pending" | "synced";
  label?: string;
}

export function StatusBadge({ status, label }: Props) {
  const map = {
    safe: { bg: colors.safeBg, fg: colors.safe, text: "SAFE" },
    triggered: { bg: colors.warningBg, fg: colors.warning, text: "🚨 TRIGGERED" },
    pending: { bg: colors.pendingBg, fg: colors.pending, text: "PENDING SYNC" },
    synced: { bg: colors.safeBg, fg: colors.safe, text: "SYNCED" },
  }[status];

  return (
    <View style={[styles.badge, { backgroundColor: map.bg }]}>
      <Text style={[styles.text, { color: map.fg }]}>{label ?? map.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
    alignSelf: "flex-start",
  },
  text: { fontSize: 11, fontWeight: "700" },
});
