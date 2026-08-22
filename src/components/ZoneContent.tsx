import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useAppStore } from "@/store/useAppStore";
import { StatusBadge } from "@/components/components/StatusBadge";
import { colors, spacing, radius } from "@/theme/colors";

export function ZoneContent() {
  const zones = useAppStore((state) => state.zones) || [];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.headerTitle}>Monitored Zones</Text>
      <Text style={styles.headerSubtitle}>
        Real-time micro-climate monitoring and community risk tiers
      </Text>

      {zones.map((zone) => {
        return (
          <View key={zone.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.zoneName}>{zone.name}</Text>
                <Text style={styles.zoneMeta}>
                  Risks: {zone.riskTypes ? zone.riskTypes.join(", ") : "N/A"}
                </Text>
              </View>
              {/* FIXED: Using exact strict StatusBadge statuses */}
              <StatusBadge
                status={zone.triggerStatus === "safe" ? "safe" : "triggered"}
                label={zone.triggerStatus ? zone.triggerStatus.toUpperCase() : "SAFE"}
              />
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>Beneficiaries</Text>
                <Text style={styles.statValue}>{zone.beneficiaryCount}</Text>
              </View>

              <View style={styles.statBox}>
                <Text style={styles.statLabel}>Trigger Threshold</Text>
                <Text style={styles.statValue}>120 mm</Text>
              </View>

              <View style={styles.statBox}>
                <Text style={styles.statLabel}>Zone Pool</Text>
                <Text style={styles.statValue}>₹{zone.poolContribution}</Text>
              </View>
            </View>

            <View style={styles.footerInfo}>
              <Text style={styles.footerText}>
                Status: <Text style={{ fontWeight: "bold" }}>Active Monitoring</Text>
              </Text>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

// FIXED: Using only your actual theme colors
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md },
  headerTitle: { fontSize: 22, fontWeight: "bold", color: colors.text },
  headerSubtitle: { fontSize: 14, color: colors.textMuted, marginBottom: spacing.md },
  card: { backgroundColor: colors.card, borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: spacing.md },
  zoneName: { fontSize: 18, fontWeight: "bold", color: colors.text },
  zoneMeta: { fontSize: 12, color: colors.textMuted, marginTop: 2, textTransform: "capitalize" },
  statsRow: { flexDirection: "row", justifyContent: "space-between", backgroundColor: colors.bg, padding: spacing.sm, borderRadius: radius.sm },
  statBox: { alignItems: "center" },
  statLabel: { fontSize: 11, color: colors.textMuted },
  statValue: { fontSize: 15, fontWeight: "bold", color: colors.primary, marginTop: 2 },
  footerInfo: { marginTop: spacing.sm, paddingTop: spacing.xs },
  footerText: { fontSize: 12, color: colors.textMuted }
});