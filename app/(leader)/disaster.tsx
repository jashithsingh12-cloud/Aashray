import React, { useState } from "react";
import { View, Text, ScrollView, TextInput, StyleSheet } from "react-native";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, radius } from "@/theme/colors";
import { StatusBadge } from "@/components/components/StatusBadge";

export default function LeaderVerifyScreen() {
  // Use store users/members with safe array fallback
  const members = useAppStore((state: any) => state.members || state.users || []);
  const [searchQuery, setSearchQuery] = useState("");
  const [searched, setSearched] = useState(false);

  const filteredMembers = members.filter((m: any) => {
    const q = searchQuery.toLowerCase();
    const name = (m.name || "").toLowerCase();
    const id = (m.id || "").toLowerCase();
    const phone = (m.phone || "").toLowerCase();
    return name.includes(q) || id.includes(q) || phone.includes(q);
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Member Verification</Text>
      <Text style={styles.subtitle}>
        Search registered members by name, ID, or phone number to verify coverage status.
      </Text>

      {/* Search Input Card */}
      <View style={styles.card}>
        <Text style={styles.sectionHeader}>🔍 Search Member Directory</Text>
        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            placeholder="Enter name, ID (e.g., M-001), or phone"
            placeholderTextColor={colors.textMuted}
            value={searchQuery}
            onChangeText={(text) => {
              setSearchQuery(text);
              setSearched(true);
            }}
          />
        </View>
      </View>

      {/* Results Section */}
      {searched && searchQuery.trim().length > 0 && (
        <View style={styles.card}>
          <Text style={styles.sectionHeader}>Results ({filteredMembers.length})</Text>
          
          {filteredMembers.length === 0 ? (
            <Text style={styles.noResultsText}>No members found matching "{searchQuery}".</Text>
          ) : (
            filteredMembers.map((member: any) => (
              <View key={member.id || Math.random()} style={styles.memberRow}>
                <View style={styles.memberInfo}>
                  <Text style={styles.memberName}>{member.name || "Unknown Member"}</Text>
                  <Text style={styles.memberSub}>ID: {member.id || "--"} | Zone: {member.zoneId || "Z-01"}</Text>
                  <Text style={styles.memberSub}>Phone: {member.phone || "N/A"}</Text>
                </View>
                <StatusBadge 
                  status={member.status === "active" ? "synced" : "pending"} 
                  label={(member.status || "active").toUpperCase()} 
                />
              </View>
            ))
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.md },
  title: { fontSize: 22, fontWeight: "bold", color: colors.text },
  subtitle: { fontSize: 14, color: colors.textMuted, marginBottom: spacing.md },
  card: { backgroundColor: colors.card, padding: spacing.md, borderRadius: radius.md, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  sectionHeader: { fontSize: 16, fontWeight: "bold", color: colors.text, marginBottom: spacing.sm },
  searchRow: { flexDirection: "row", gap: spacing.sm },
  input: { flex: 1, borderWidth: 1, borderColor: colors.border, borderRadius: radius.sm, paddingHorizontal: spacing.sm, height: 44, color: colors.text, backgroundColor: colors.bg },
  noResultsText: { fontSize: 13, color: colors.textMuted, fontStyle: "italic", marginTop: spacing.xs },
  memberRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border },
  memberInfo: { flex: 1, marginRight: spacing.sm },
  memberName: { fontSize: 14, fontWeight: "600", color: colors.text },
  memberSub: { fontSize: 12, color: colors.textMuted, marginTop: 2 }
});