import { View, Text, StyleSheet } from "react-native";
import { colors, spacing } from "@/theme/colors";

export default function Screen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Beneficiary Enrollment</Text>
      <Text style={styles.note}>Coming in a later build step.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, alignItems: "center", justifyContent: "center", padding: spacing.lg },
  title: { fontSize: 20, fontWeight: "700", color: colors.text },
  note: { fontSize: 13, color: colors.textMuted, marginTop: spacing.sm },
});
