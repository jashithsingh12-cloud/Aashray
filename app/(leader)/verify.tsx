import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useAppStore } from "@/store/useAppStore";
import { IDCard } from "@/components/components/IDCard";
import { colors, spacing, radius } from "@/theme/colors";

type Step = "input" | "scanning" | "found" | "not_found";

export default function Verify() {
  const { beneficiaries, zones, addTransaction } = useAppStore();
  const [query, setQuery] = useState("");
  const [step, setStep] = useState<Step>("input");
  const [foundId, setFoundId] = useState<string | null>(null);

  async function handleScan() {
    if (!query.trim()) return;
    setStep("scanning");
    await new Promise((res) => setTimeout(res, 900));

    const match = beneficiaries.find(
      (b) => b.id.toLowerCase() === query.trim().toLowerCase() || b.qrCode.toLowerCase() === query.trim().toLowerCase()
    );

    if (match) {
      setFoundId(match.id);
      setStep("found");
      addTransaction({
        type: "verification",
        beneficiaryId: match.id,
        zoneId: match.zoneId,
        status: "completed",
        note: `${match.name} verified by leader (QR + fingerprint match)`,
      });
    } else {
      setStep("not_found");
    }
  }

  function reset() {
    setQuery("");
    setFoundId(null);
    setStep("input");
  }

  const foundBeneficiary = beneficiaries.find((b) => b.id === foundId);
  const foundZone = zones.find((z) => z.id === foundBeneficiary?.zoneId);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.md, paddingBottom: spacing.xl }}>
      <Text style={styles.header}>Identity Verification</Text>
      <Text style={styles.subheader}>Simulated QR scan — enter a Beneficiary ID (e.g. BEN-0001) to look them up.</Text>

      {step === "input" && (
        <>
          <TextInput
            style={styles.input}
            value={query}
            onChangeText={setQuery}
            placeholder="Type Beneficiary ID"
            autoCapitalize="characters"
          />
          <Pressable style={styles.primaryButton} onPress={handleScan}>
            <Text style={styles.primaryButtonText}>🔍Search</Text>
          </Pressable>
        </>
      )}

      {step === "scanning" && (
        <View style={styles.center}>
          <ActivityIndicator color={colors.primary} size="large" />
          <Text style={styles.flowText}>
            Scan QR{"\n"}↓{"\n"}Find beneficiary{"\n"}↓{"\n"}Compare simulated fingerprint{"\n"}↓{"\n"}Identity verified
          </Text>
        </View>
      )}

      {step === "found" && foundBeneficiary && (
        <View>
          <View style={styles.successBanner}>
            <Text style={styles.successText}>✅ Identity Verified</Text>
          </View>
          <IDCard beneficiary={foundBeneficiary} zone={foundZone} />
          <Pressable style={styles.linkButton} onPress={reset}>
            <Text style={styles.linkButtonText}>Verify Another</Text>
          </Pressable>
        </View>
      )}

      {step === "not_found" && (
        <View style={styles.center}>
          <Text style={{ fontSize: 32 }}>⚠️</Text>
          <Text style={styles.notFoundText}>No beneficiary found for "{query}"</Text>
          <Pressable style={styles.linkButton} onPress={reset}>
            <Text style={styles.linkButtonText}>Try Again</Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  center: { alignItems: "center", justifyContent: "center", padding: spacing.lg },
  header: { fontSize: 20, fontWeight: "800", color: colors.text },
  subheader: { fontSize: 12, color: colors.textMuted, marginTop: 4, marginBottom: spacing.md },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.sm,
    fontSize: 14,
    marginBottom: spacing.md,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: "center",
  },
  primaryButtonText: { color: colors.white, fontWeight: "700", fontSize: 14 },
  flowText: { fontSize: 12, color: colors.textMuted, marginTop: spacing.md, textAlign: "center", lineHeight: 20 },
  successBanner: {
    backgroundColor: colors.safeBg,
    borderRadius: radius.md,
    padding: spacing.sm,
    alignItems: "center",
    marginBottom: spacing.md,
  },
  successText: { color: colors.safe, fontWeight: "800", fontSize: 14 },
  notFoundText: { fontSize: 14, color: colors.warning, fontWeight: "700", marginTop: spacing.sm, textAlign: "center" },
  linkButton: { marginTop: spacing.md, alignSelf: "center" },
  linkButtonText: { fontSize: 13, color: colors.secondary, fontWeight: "600" },
});