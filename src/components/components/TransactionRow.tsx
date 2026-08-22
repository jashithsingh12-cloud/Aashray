import { View, Text, StyleSheet } from "react-native";
import { Transaction } from "@/models/types";
import { colors, spacing, radius } from "@/theme/colors";

const TYPE_META: Record<Transaction["type"], { emoji: string; label: string }> = {
  contribution: { emoji: "💰", label: "Contribution" },
  enrollment: { emoji: "📝", label: "Enrollment" },
  trigger: { emoji: "⛈", label: "Disaster Trigger" },
  payout: { emoji: "💸", label: "Payout" },
  verification: { emoji: "🪪", label: "Identity Verification" },
  sync: { emoji: "🔄", label: "Sync" },
};

export function TransactionRow({ tx }: { tx: Transaction }) {
  const meta = TYPE_META[tx.type];
  const time = new Date(tx.timestamp).toLocaleString();

  return (
    <View style={styles.row}>
      <Text style={styles.emoji}>{meta.emoji}</Text>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{meta.label}</Text>
        <Text style={styles.meta}>
          {tx.note ?? [tx.beneficiaryId, tx.zoneId].filter(Boolean).join(" · ")}
        </Text>
        <Text style={styles.time}>{time}</Text>
      </View>
      {tx.amount != null ? <Text style={styles.amount}>₹{tx.amount}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  emoji: { fontSize: 20 },
  title: { fontSize: 13, fontWeight: "700", color: colors.text },
  meta: { fontSize: 11, color: colors.textMuted, marginTop: 1 },
  time: { fontSize: 10, color: colors.textMuted, marginTop: 1 },
  amount: { fontSize: 13, fontWeight: "800", color: colors.primary },
});
