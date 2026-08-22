import React from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, radius } from "@/theme/colors";
import { StatusBadge } from "@/components/components/StatusBadge";

export default function LeaderHomeScreen() {
  const router = useRouter();
  const zones = useAppStore((state) => state.zones) || [];
  const beneficiaries = useAppStore((state) => state.beneficiaries) || [];
  const pendingSyncCount = useAppStore((state) => state.pendingSyncCount);
  const markSynced = useAppStore((state) => state.markSynced);
  const totalPool = useAppStore((state) => state.totalPool());

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Community Leader Dashboard</Text>
      <Text style={styles.subtitle}>
        Manage micro-zones, offline enrollments, and parametric triggers.
      </Text>

      {/* Offline Sync Banner */}
      {pendingSyncCount > 0 && (
        <View style={styles.syncBanner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.syncTitle}>Offline Mode Active</Text>
            <Text style={styles.syncSubtitle}>
              {pendingSyncCount} record(s) stored locally waiting for cloud sync.
            </Text>
          </View>
          <TouchableOpacity
            style={styles.syncButton}
            onPress={() => {
              markSynced();
              Alert.alert("Synced", "All local records successfully pushed to cloud ledger.");
            }}
          >
            <Text style={styles.syncButtonText}>Sync Now</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Overview Stats Cards */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Total Pool Funds</Text>
          <Text style={styles.statValue}>₹{totalPool}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Beneficiaries</Text>
          <Text style={styles.statValue}>{beneficiaries.length}</Text>
        </View>
      </View>

      <View style={[styles.statCard, { marginBottom: spacing.md }]}>
        <Text style={styles.statLabel}>Monitored Zones</Text>
        <Text style={styles.statValue}>{zones.length} Active Micro-Regions</Text>
      </View>

      {/* Quick Action Shortcuts */}
      <Text style={styles.sectionHeader}>Quick Actions</Text>
      
      <TouchableOpacity 
        style={styles.actionButton} 
        onPress={() => router.push("/(leader)/enroll" as any)}
      >
        <View>
          <Text style={styles.actionTitle}>Enroll Beneficiary</Text>
          <Text style={styles.actionDesc}>Register displaced individuals with biometric offline fallback</Text>
        </View>
        <Text style={styles.actionArrow}>→</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.actionButton} 
        onPress={() => router.push("/(leader)/disaster" as any)}
      >
        <View>
          <Text style={styles.actionTitle}>Simulate Disaster Trigger</Text>
          <Text style={styles.actionDesc}>Test rainfall thresholds to release automated zone payouts</Text>
        </View>
        <Text style={styles.actionArrow}>→</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.actionButton} 
        onPress={() => router.push("/(leader)/transactions" as any)}
      >
        <View>
          <Text style={styles.actionTitle}>Audit Trail Ledger</Text>
          <Text style={styles.actionDesc}>View transparent transaction history of funds and claims</Text>
        </View>
        <Text style={styles.actionArrow}>→</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md },
  title: { fontSize: 22, fontWeight: "bold", color: colors.text },
  subtitle: { fontSize: 14, color: colors.textMuted, marginBottom: spacing.md },
  
  syncBanner: {
    backgroundColor: colors.warningBg,
    borderWidth: 1,
    borderColor: colors.warning,
    padding: spacing.md,
    borderRadius: radius.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  syncTitle: { fontSize: 14, fontWeight: "bold", color: colors.warning },
  syncSubtitle: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  syncButton: { backgroundColor: colors.warning, paddingVertical: 6, paddingHorizontal: 12, borderRadius: radius.sm },
  syncButtonText: { color: colors.white, fontWeight: "bold", fontSize: 12 },

  statsGrid: { flexDirection: "row", gap: spacing.sm, marginBottom: spacing.sm },
  statCard: { flex: 1, backgroundColor: colors.card, padding: spacing.md, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border },
  statLabel: { fontSize: 12, color: colors.textMuted },
  statValue: { fontSize: 18, fontWeight: "bold", color: colors.text, marginTop: 4 },

  sectionHeader: { fontSize: 18, fontWeight: "bold", color: colors.text, marginVertical: spacing.sm },
  
  actionButton: {
    backgroundColor: colors.card,
    padding: spacing.md,
    borderRadius: radius.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionTitle: { fontSize: 16, fontWeight: "bold", color: colors.text },
  actionDesc: { fontSize: 12, color: colors.textMuted, marginTop: 2, maxWidth: 280 },
  actionArrow: { fontSize: 18, fontWeight: "bold", color: colors.primary },
});