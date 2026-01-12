import { Mcq } from "@/src/services/local/mcq.local.service";
import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

interface QuestionsListProps {
  data: Mcq[];
}

export const QuestionsList = ({ data }: QuestionsListProps) => {
  if (data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No questions yet.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
      renderItem={({ item, index }) => (
        <View style={styles.card}>
          <View style={styles.cardIconContainer}>
            <Text style={styles.cardIndexText}>{index + 1}</Text>
          </View>
          <View style={styles.cardInfo}>
            <Text style={styles.cardTitle} numberOfLines={1}>
              {item.question}
            </Text>
            <Text style={styles.cardSubtitle}>
              {Array.isArray(item.options) ? item.options.length : 0} Options
            </Text>
          </View>
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 40,
  },
  emptyText: {
    fontSize: 16,
    color: "#9CA3AF",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  cardIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#F0F0FF", // Light Indigo background
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  cardInfo: {
    flex: 1,
  },
  cardIndexText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#6C63FF",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A2E",
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 13,
    color: "#8E8E93",
    fontWeight: "500",
  },
});
