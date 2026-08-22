import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, radius } from "@/theme/colors";
import { StatusBadge } from "@/components/components/StatusBadge";

export default function MemberPayoutsScreen() {
  const payouts = useAppStore((state) => state.payouts) || [];
  const beneficiaries = useAppStore((state) => state.beneficiaries) || [];

  // For the hackathon demo, let's assume the current logged-in member is the first beneficiary (BEN-0001)
  // or show all payouts if they want to view community distribution. Let's filter for BEN-0001 as "my" payouts.
  const myBeneficiaryId = beneficiaries[0]?.id || "BEN-0001";
  const myPayouts = payouts.filter((p) => p.beneficiaryId === myBeneficiaryId);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>My Insurance Payouts</Text>
      <Text style={styles.subtitle}>
        Automated parametric claims distributed directly to your account.
      </Text>

      {myPayouts.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No Payouts Received Yet</Text>
          <Text style={styles.emptySubtitle}>
            When a disaster threshold is breached in your zone, your equal share of the pool will appear here instantly.
          </Text>
        </View>
      ) : (
        myPayouts.map((payout) => (
          <View key={payout.id} style={styles.card}>
            <View style={styles.header}>
              <Text style={styles.cardTitle}>Parametric Relief Claim</Text>
              <StatusBadge status="synced" label="Paid" />
            </View>
            <Text style={styles.amount}>+₹{payout.amount}</Text>
            <Text style={styles.metaText}>Zone ID: {payout.zoneId}</Text>
            <Text style={styles.metaText}>
              Disbursed At: {new Date(payout.timestamp).toLocaleString()}
            </Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md },
  title: { fontSize: 22, fontWeight: "bold", color: colors.text },
  subtitle: { fontSize: 14, color: colors.textMuted, marginBottom: spacing.md },
  emptyCard: { backgroundColor: colors.card, padding: spacing.lg, borderRadius: radius.md, alignItems: "center", borderWidth: 1, borderColor: colors.border },
  emptyTitle: { fontSize: 16, fontWeight: "bold", color: colors.text },
  emptySubtitle: { fontSize: 13, color: colors.textMuted, marginTop: 4, textAlign: "center" },
  card: { backgroundColor: colors.card, padding: spacing.md, borderRadius: radius.md, marginBottom: spacing.sm, borderWidth: 1, borderColor: colors.border },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.xs },
  cardTitle: { fontSize: 16, fontWeight: "bold", color: colors.text },
  amount: { fontSize: 20, fontWeight: "bold", color: colors.safe, marginVertical: 4 },
  metaText: { fontSize: 12, color: colors.textMuted, marginTop: 2 }
});