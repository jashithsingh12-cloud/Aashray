import { View, Text, StyleSheet } from "react-native";
import QRCode from "react-native-qrcode-svg";
import { Beneficiary, Zone } from "@/models/types";
import { colors, spacing, radius } from "@/theme/colors";

interface Props {
  beneficiary: Beneficiary;
  zone?: Zone;
}

export function IDCard({ beneficiary, zone }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.orgName}>Climate Micro-Insurance</Text>
          <Text style={styles.cardType}>Digital Beneficiary ID</Text>
        </View>
        <Text style={styles.statusDot}>{beneficiary.enrolled ? "🟢" : "⚪️"}</Text>
      </View>

      <View style={styles.body}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>{beneficiary.name}</Text>

          <Text style={styles.label}>Beneficiary ID</Text>
          <Text style={styles.valueMono}>{beneficiary.id}</Text>

          <Text style={styles.label}>Zone</Text>
          <Text style={styles.value}>{zone?.name ?? beneficiary.zoneId}</Text>

          <Text style={styles.label}>National ID</Text>
          <Text style={styles.value}>{beneficiary.nationalId ? "On file" : "Not provided"}</Text>
        </View>

        <View style={styles.qrWrap}>
          <QRCode value={beneficiary.qrCode} size={96} color={colors.text} backgroundColor={colors.white} />
        </View>
      </View>

      <View style={styles.footerRow}>
        <Badge label="Fingerprint" ok={!!beneficiary.fingerprintHash} />
        <Badge label={beneficiary.syncStatus === "synced" ? "Synced" : "Pending Sync"} ok={beneficiary.syncStatus === "synced"} />
      </View>
    </View>
  );
}

function Badge({ label, ok }: { label: string; ok: boolean }) {
  return (
    <View style={[styles.badge, { backgroundColor: ok ? colors.safeBg : colors.pendingBg }]}>
      <Text style={{ color: ok ? colors.safe : colors.pending, fontSize: 11, fontWeight: "700" }}>
        {ok ? "✓ " : "⏳ "}{label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: spacing.sm,
    marginBottom: spacing.sm,
  },
  orgName: { fontSize: 13, fontWeight: "800", color: colors.primary },
  cardType: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  statusDot: { fontSize: 14 },
  body: { flexDirection: "row", gap: spacing.md },
  label: { fontSize: 10, color: colors.textMuted, marginTop: spacing.sm, textTransform: "uppercase" },
  value: { fontSize: 14, fontWeight: "700", color: colors.text },
  valueMono: { fontSize: 14, fontWeight: "700", color: colors.primary },
  qrWrap: { alignItems: "center", justifyContent: "center" },
  footerRow: { flexDirection: "row", gap: spacing.sm, marginTop: spacing.md },
  badge: { paddingHorizontal: spacing.sm, paddingVertical: 4, borderRadius: radius.full },
});