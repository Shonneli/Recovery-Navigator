import React, { useState, useEffect } from "react";
import { View, Text, TextInput, StyleSheet, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import colors from "../theme/colors";

export default function SettingsScreen() {
  const [patientName, setPatientName] = useState("");
  const [surgeryType, setSurgeryType] = useState("");
  const [surgeryDate, setSurgeryDate] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const savedName = await AsyncStorage.getItem("patientName");
      const savedType = await AsyncStorage.getItem("surgeryType");
      const savedDate = await AsyncStorage.getItem("surgeryDate");

      if (savedName !== null) setPatientName(savedName);
      if (savedType !== null) setSurgeryType(savedType);
      if (savedDate !== null) setSurgeryDate(savedDate);
    } catch (err) {
      console.log("Failed to load profile", err);
    } finally {
      setLoading(false);
    }
  };

  const handleNameChange = async (text) => {
    setPatientName(text);
    await AsyncStorage.setItem("patientName", text);
  };

  const handleTypeChange = async (text) => {
    setSurgeryType(text);
    await AsyncStorage.setItem("surgeryType", text);
  };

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

  const handleDateChange = async (text) => {
    const formatted = formatDateInput(text);
    setSurgeryDate(formatted);
    await AsyncStorage.setItem("surgeryDate", formatted);
  };

  const daysSinceSurgery = () => {
    if (!surgeryDate || surgeryDate.length < 10) return null;
    const surgery = new Date(surgeryDate);
    if (isNaN(surgery)) return null;
    const today = new Date();
    const diffDays = Math.floor((today - surgery) / (1000 * 60 * 60 * 24));
    return diffDays >= 0 ? diffDays : null;
  };

  const dayCount = daysSinceSurgery();

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Profile</Text>

      <Text style={styles.label}>Your Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        placeholderTextColor={colors.textSecondary}
        value={patientName}
        onChangeText={handleNameChange}
      />

      <Text style={styles.label}>Surgery Type</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Knee Replacement"
        placeholderTextColor={colors.textSecondary}
        value={surgeryType}
        onChangeText={handleTypeChange}
      />

      <Text style={styles.label}>Surgery Date</Text>
      <TextInput
        style={styles.input}
        placeholder="YYYY-MM-DD"
        placeholderTextColor={colors.textSecondary}
        value={surgeryDate}
        onChangeText={handleDateChange}
        keyboardType="numeric"
        maxLength={10}
      />

      {patientName !== "" && (
        <View style={styles.previewCard}>
          <Text style={styles.previewText}>
            Welcome back, {patientName}
            {surgeryType !== "" ? ` — recovering from ${surgeryType}` : ""}
          </Text>
          {dayCount !== null && (
            <Text style={styles.dayCountText}>Day {dayCount} of recovery</Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: colors.background },
  centered: { justifyContent: "center", alignItems: "center" },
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
  previewCard: {
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: 14,
    marginTop: 24,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  previewText: {
    fontSize: 15,
    color: colors.textPrimary,
    fontStyle: "italic",
  },
  dayCountText: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.primary,
    marginTop: 8,
  },
});