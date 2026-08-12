import React from "react";
import { View, Text, StyleSheet } from "react-native";
import colors from "../theme/colors";
import formatDate from "../utils/formatDate";

export default function DetailScreen({ route }) {
  const { entry } = route.params;

  const getPainColor = (level) => {
    if (level >= 6) return colors.danger;
    if (level >= 4) return colors.primary;
    return colors.success;
  };

  return (
    <View style={styles.container}>
        <Text style={styles.date}>{formatDate(entry.date)}</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Pain Level</Text>
        <View
          style={[
            styles.badge,
            { backgroundColor: getPainColor(entry.painLevel) },
          ]}
        >
          <Text style={styles.badgeText}>{entry.painLevel}/10</Text>
        </View>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Mood</Text>
        <Text style={styles.value}>{entry.mood}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Medication Taken</Text>
        <Text style={styles.value}>
          {entry.medicationTaken ? "Yes" : "No"}
        </Text>
      </View>

      <View style={styles.notesCard}>
        <Text style={styles.notesLabel}>Notes</Text>
        <Text style={styles.notesText}>{entry.notes}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: colors.background },
  date: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.textPrimary,
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  label: { fontSize: 15, color: colors.textSecondary },
  value: { fontSize: 15, fontWeight: "600", color: colors.textPrimary },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgeText: { color: "#fff", fontWeight: "bold", fontSize: 12 },
  notesCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  notesLabel: {
    fontSize: 14,
    fontWeight: "bold",
    color: colors.textSecondary,
    marginBottom: 6,
  },
  notesText: { fontSize: 15, color: colors.textPrimary, lineHeight: 22 },
});