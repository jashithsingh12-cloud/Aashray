import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";
import { useAppStore } from "@/store/useAppStore";
import { Role } from "@/models/types";
import { colors, spacing, radius } from "@/theme/colors";

const ROLES: { role: Role; label: string; desc: string; emoji: string }[] = [
  { role: "member", label: "Community Member", desc: "View your status, ID, and payouts", emoji: "🧑‍🤝‍🧑" },
  { role: "leader", label: "Community Leader / NGO Worker", desc: "Enroll, verify, manage zones", emoji: "🧭" },
  { role: "admin", label: "Admin / Demo Mode", desc: "Simulate disasters, manage pool", emoji: "🛠" },
];

export default function RoleSelector() {
  const setRole = useAppStore((s) => s.setRole);

  function handleSelect(role: Role) {
    setRole(role);
    if (role === "member") {
      router.replace("/(member)/home");
    } else {
      router.replace("/(leader)/home");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌊 Climate Micro-Insurance</Text>
      <Text style={styles.subtitle}>Community-based parametric protection for displaced populations</Text>

      <View style={{ marginTop: spacing.xl, width: "100%" }}>
        {ROLES.map((r) => (
          <Pressable key={r.role} style={styles.card} onPress={() => handleSelect(r.role)}>
            <Text style={styles.emoji}>{r.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{r.label}</Text>
              <Text style={styles.cardDesc}>{r.desc}</Text>
            </View>
          </Pressable>
        ))}
      </View>

      <Text style={styles.footer}>Demo mode · no real authentication</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.lg,
  },
  title: { fontSize: 26, fontWeight: "800", color: colors.text, textAlign: "center" },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center",
    marginTop: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  emoji: { fontSize: 32 },
  cardTitle: { fontSize: 16, fontWeight: "700", color: colors.text },
  cardDesc: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  footer: { marginTop: spacing.xl, fontSize: 12, color: colors.textMuted },
});
