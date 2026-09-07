import React, { useState, useCallback } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet } from "react-native";
import axios from "axios";
import colors from "../theme/colors";
import formatDate from "../utils/formatDate";
import moodEmoji from "../utils/moodEmoji";
import { useFocusEffect } from "@react-navigation/native";

const API_URL = "https://6a9ac9089a7ec1b817d29232.mockapi.io/api/v1/entries";

export default function HomeScreen({ navigation }) {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadEntries = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setEntries(response.data);
      setError("");
    } catch (err) {
      setError("Unable to load your recovery entries. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadEntries();
    }, [])
  );

  const getPainColor = (level) => {
    if (level >= 6) return colors.danger;
    if (level >= 4) return colors.primary;
    return colors.success;
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (entries.length === 0) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.emptyText}>No recovery entries yet.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.header}>Recovery Timeline</Text>
        <Text style={styles.subheader}>{entries.length} entries logged</Text>
      </View>

      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("Detail", { entry: item })}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.date}>{formatDate(item.date)}</Text>
              <View
                style={[
                  styles.painBadge,
                  { backgroundColor: getPainColor(item.painLevel) },
                ]}
              >
                <Text style={styles.painBadgeText}>{item.painLevel}/10</Text>
              </View>
            </View>
            <Text style={styles.mood}>
              {moodEmoji(item.mood)} {item.mood}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  centered: { justifyContent: "center", alignItems: "center" },
  header: { fontSize: 26, fontWeight: "bold", color: colors.textPrimary },
  subheader: { fontSize: 14, color: colors.textSecondary, marginBottom: 16 },
  errorText: { fontSize: 15, color: colors.danger, textAlign: "center", paddingHorizontal: 20 },
  emptyText: { fontSize: 15, color: colors.textSecondary },
  card: {
    backgroundColor: colors.card,
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  date: { fontSize: 16, fontWeight: "600", color: colors.textPrimary },
  painBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  painBadgeText: { color: "#fff", fontWeight: "bold", fontSize: 12 },
  mood: { color: colors.textSecondary, fontSize: 15 },
});