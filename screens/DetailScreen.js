import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from "react-native";
import axios from "axios";
import colors from "../theme/colors";
import formatDate from "../utils/formatDate";

const API_URL = "https://6a9ac9089a7ec1b817d29232.mockapi.io/api/v1/entries";

export default function DetailScreen({ route, navigation }) {
  const { entry } = route.params;
  const [deleting, setDeleting] = useState(false);

  const getPainColor = (level) => {
    if (level >= 6) return colors.danger;
    if (level >= 4) return colors.primary;
    return colors.success;
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete Entry",
      "Are you sure you want to delete this recovery entry? This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              setDeleting(true);
              await axios.delete(`${API_URL}/${entry.id}`);
              navigation.goBack();
            } catch (err) {
              Alert.alert("Error", "Unable to delete entry. Please try again.");
              setDeleting(false);
            }
          },
        },
      ]
    );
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

      <TouchableOpacity
        style={styles.editButton}
        onPress={() => navigation.navigate("EditEntry", { entry })}
      >
        <Text style={styles.editButtonText}>Edit Entry</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={handleDelete}
        disabled={deleting}
      >
        {deleting ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.deleteButtonText}>Delete Entry</Text>
        )}
      </TouchableOpacity>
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
  editButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    marginTop: 24,
  },
  editButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  deleteButton: {
    backgroundColor: colors.danger,
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    marginTop: 12,
  },
  deleteButtonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});