import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, radius } from "@/theme/colors";
import { StatusBadge } from "@/components/components/StatusBadge";

export default function LeaderTransactionsScreen() {
  const transactions = useAppStore((state) => state.transactions) || [];
  const beneficiaries = useAppStore((state) => state.beneficiaries) || [];
  
  // Sort newest first
  const sortedTxs = [...transactions].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Aashray Immutable Audit Trail</Text>
      <Text style={styles.subtitle}>
        Transparent ledger of all enrollments, contributions, and automated payouts.
      </Text>

      {sortedTxs.length === 0 ? (
        <Text style={styles.emptyText}>No transactions recorded.</Text>
      ) : (
        sortedTxs.map((tx, index) => {
          const beneficiary = beneficiaries.find(b => b.id === tx.beneficiaryId);
          const isPayout = tx.type === "payout";

          // FIXED: Unique compound key to prevent key collision crashes
          const uniqueKey = `${tx.id}-${index}`;

          return (
            <View key={uniqueKey} style={styles.card}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={styles.txType}>
                    {tx.type.toUpperCase()}
                  </Text>
                  <Text style={styles.benName}>
                    {beneficiary ? beneficiary.name : tx.beneficiaryId}
                  </Text>
                </View>
                {tx.amount ? (
                  <Text style={[styles.amount, isPayout && styles.amountPayout]}>
                    {isPayout ? "+" : ""}₹{tx.amount}
                  </Text>
                ) : (
                  <StatusBadge status="synced" label="Logged" />
                )}
              </View>
              
              <View style={styles.cardFooter}>
                <Text style={styles.metaText}>
                  {new Date(tx.timestamp).toLocaleString([], {
                    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
                  })}
                </Text>
                <Text style={styles.metaText}>Zone: {tx.zoneId}</Text>
              </View>
              
              {tx.note && (
                <Text style={styles.noteText}>📝 {tx.note}</Text>
              )}
            </View>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md },
  title: { fontSize: 22, fontWeight: "bold", color: colors.text },
  subtitle: { fontSize: 14, color: colors.textMuted, marginBottom: spacing.md },
  emptyText: { fontSize: 14, color: colors.textMuted, fontStyle: "italic" },
  card: { backgroundColor: colors.card, borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.sm, borderWidth: 1, borderColor: colors.border },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: spacing.sm },
  txType: { fontSize: 12, fontWeight: "bold", color: colors.textMuted, marginBottom: 2 },
  benName: { fontSize: 16, fontWeight: "600", color: colors.text },
  amount: { fontSize: 16, fontWeight: "bold", color: colors.text },
  amountPayout: { color: colors.safe },
  cardFooter: { flexDirection: "row", justifyContent: "space-between", borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.sm },
  metaText: { fontSize: 12, color: colors.textMuted },
  noteText: { fontSize: 12, color: colors.primaryDark, marginTop: spacing.sm, backgroundColor: colors.safeBg, padding: 6, borderRadius: 4 }
});