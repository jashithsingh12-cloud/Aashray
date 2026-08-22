import { View, Text, StyleSheet } from "react-native";
import { colors, spacing, radius } from "@/theme/colors";

interface Props {
  label: string;
  value: string;
  sub?: string;
  accent?: "default" | "safe" | "warning";
}

export function StatCard({ label, value, sub, accent = "default" }: Props) {
  const valueColor =
    accent === "safe" ? colors.safe : accent === "warning" ? colors.warning : colors.text;

  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color: valueColor }]}>{value}</Text>
      {sub ? <Text style={styles.sub}>{sub}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    flexBasis: "47%",
    marginBottom: spacing.md,
  },
  label: { fontSize: 12, color: colors.textMuted, fontWeight: "600" },
  value: { fontSize: 24, fontWeight: "800", marginTop: 4 },
  sub: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
});
