import { useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet, ActivityIndicator } from "react-native";
import { useAppStore } from "@/store/useAppStore";
import { IDCard } from "@/components/components/IDCard";
import { colors, spacing, radius } from "@/theme/colors";

type VerifyState = "idle" | "scanning" | "verified";

export default function MemberIdCard() {
  const { beneficiaries, zones, addTransaction } = useAppStore();
  const me = beneficiaries[0];
  const myZone = zones.find((z) => z.id === me?.zoneId);

  const [verifyState, setVerifyState] = useState<VerifyState>("idle");

  async function handleVerify() {
    setVerifyState("scanning");
    await new Promise((res) => setTimeout(res, 1200));
    setVerifyState("verified");
    addTransaction({
      type: "verification",
      beneficiaryId: me.id,
      zoneId: me.zoneId,
      status: "completed",
      note: `${me.name} identity verified via QR + fingerprint match`,
    });
  }

  if (!me) {
    return (
      <View style={styles.center}>
        <Text>No beneficiary data.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.md }}>
      <Text style={styles.header}>My Digital ID</Text>
      <IDCard beneficiary={me} zone={myZone} />

      <View style={styles.verifyBox}>
        {verifyState === "idle" && (
          <Pressable style={styles.primaryButton} onPress={handleVerify}>
            <Text style={styles.primaryButtonText}>🔍 Verify Identity</Text>
          </Pressable>
        )}
        {verifyState === "scanning" && (
          <View style={styles.center}>
            <ActivityIndicator color={colors.primary} />
            <Text style={styles.flowText}>Scan QR → Find beneficiary → Compare fingerprint...</Text>
          </View>
        )}
        {verifyState === "verified" && (
          <View style={styles.center}>
            <Text style={{ fontSize: 32 }}>✅</Text>
            <Text style={styles.verifiedText}>Identity Verified</Text>
            <Pressable style={styles.linkButton} onPress={() => setVerifyState("idle")}>
              <Text style={styles.linkButtonText}>Verify Again</Text>
            </Pressable>
          </View>
        )}
      </View>

      <Text style={styles.disclaimer}>
        Simulated verification for demo purposes. No real biometric hardware is used.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  center: { alignItems: "center", justifyContent: "center", padding: spacing.md },
  header: { fontSize: 20, fontWeight: "800", color: colors.text, marginBottom: spacing.md },
  verifyBox: {
    marginTop: spacing.lg,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: "center",
  },
  primaryButtonText: { color: colors.white, fontWeight: "700", fontSize: 14 },
  flowText: { fontSize: 12, color: colors.textMuted, marginTop: spacing.sm, textAlign: "center" },
  verifiedText: { fontSize: 16, fontWeight: "800", color: colors.safe, marginTop: spacing.sm },
  linkButton: { marginTop: spacing.sm },
  linkButtonText: { fontSize: 12, color: colors.secondary, fontWeight: "600" },
  disclaimer: { fontSize: 11, color: colors.textMuted, textAlign: "center", marginTop: spacing.md },
});