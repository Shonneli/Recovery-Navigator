import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Switch,
} from "react-native";
import axios from "axios";
import colors from "../theme/colors";
import moods from "../data/moods";

const API_URL = "https://6a9ac9089a7ec1b817d29232.mockapi.io/api/v1/entries";

export default function EditEntryScreen({ route, navigation }) {
  const { entry } = route.params;

  const [date, setDate] = useState(entry.date);
  const [painLevel, setPainLevel] = useState(String(entry.painLevel));
  const [mood, setMood] = useState(entry.mood);
  const [medicationTaken, setMedicationTaken] = useState(entry.medicationTaken);
  const [notes, setNotes] = useState(entry.notes);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const formatDateInput = (text) => {
    const digitsOnly = text.replace(/\D/g, "");
    let formatted = digitsOnly;
    if (digitsOnly.length > 4) {
      formatted = `${digitsOnly.slice(0, 4)}-${digitsOnly.slice(4)}`;
    }
    if (digitsOnly.length > 6) {
      formatted = `${digitsOnly.slice(0, 4)}-${digitsOnly.slice(4, 6)}-${digitsOnly.slice(6, 8)}`;
    }
    return formatted;
  };

  const handleUpdate = async () => {
    if (!date || date.length < 10 || !painLevel || !mood) {
      setError("Please fill in date, pain level, and mood.");
      return;
    }

    const painNum = Number(painLevel);
    if (isNaN(painNum) || painNum < 0 || painNum > 10) {
      setError("Pain level must be a number between 0 and 10.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      await axios.put(`${API_URL}/${entry.id}`, {
        date,
        painLevel: painNum,
        mood,
        medicationTaken,
        notes,
      });
      navigation.navigate("Home");
    } catch (err) {
      setError("Unable to update entry. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Edit Recovery Entry</Text>

      <Text style={styles.label}>Date</Text>
      <TextInput
        style={styles.input}
        placeholder="YYYY-MM-DD"
        placeholderTextColor={colors.textSecondary}
        value={date}
        onChangeText={(text) => setDate(formatDateInput(text))}
        keyboardType="numeric"
        maxLength={10}
      />

      <Text style={styles.label}>Pain Level (0-10)</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 5"
        placeholderTextColor={colors.textSecondary}
        value={painLevel}
        onChangeText={setPainLevel}
        keyboardType="numeric"
        maxLength={2}
      />

      <Text style={styles.label}>Mood</Text>
      <View style={styles.moodRow}>
        {moods.map((m) => (
          <TouchableOpacity
            key={m.label}
            style={[
              styles.moodChip,
              mood === m.label && styles.moodChipSelected,
            ]}
            onPress={() => setMood(m.label)}
          >
            <Text style={styles.moodChipEmoji}>{m.emoji}</Text>
            <Text
              style={[
                styles.moodChipText,
                mood === m.label && styles.moodChipTextSelected,
              ]}
            >
              {m.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.switchRow}>
        <Text style={styles.label}>Medication Taken</Text>
        <Switch
          value={medicationTaken}
          onValueChange={setMedicationTaken}
          trackColor={{ false: colors.border, true: colors.primary }}
        />
      </View>

      <Text style={styles.label}>Notes</Text>
      <TextInput
        style={[styles.input, styles.notesInput]}
        placeholder="How are you feeling today?"
        placeholderTextColor={colors.textSecondary}
        value={notes}
        onChangeText={setNotes}
        multiline
      />

      {error !== "" && <Text style={styles.errorText}>{error}</Text>}

      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleUpdate}
        disabled={saving}
      >
        {saving ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.saveButtonText}>Update Entry</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: colors.background },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.textPrimary,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textSecondary,
    marginTop: 14,
    marginBottom: 6,
  },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: colors.textPrimary,
  },
  notesInput: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  moodRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  moodChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  moodChipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  moodChipEmoji: {
    fontSize: 16,
    marginRight: 6,
  },
  moodChipText: {
    fontSize: 14,
    color: colors.textPrimary,
  },
  moodChipTextSelected: {
    color: "#fff",
    fontWeight: "600",
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 14,
  },
  errorText: {
    color: colors.danger,
    fontSize: 14,
    marginTop: 16,
  },
  saveButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    marginTop: 24,
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});