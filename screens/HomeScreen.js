import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import recoveryData from "../data/recoveryData";
import colors from "../theme/colors";
import formatDate from "../utils/formatDate";
import moodEmoji from "../utils/moodEmoji";

export default function HomeScreen({ navigation }) {
  const [entries, setEntries] = useState(recoveryData);

  const getPainColor = (level) => {
    if (level >= 6) return colors.danger;
    if (level >= 4) return colors.primary;
    return colors.success;
  };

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
  header: { fontSize: 26, fontWeight: "bold", color: colors.textPrimary },
  subheader: { fontSize: 14, color: colors.textSecondary, marginBottom: 16 },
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