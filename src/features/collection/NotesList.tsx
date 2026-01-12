import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

interface Note {
  id: string;
  title: string;
  preview: string;
  date: string;
}

interface NotesListProps {
  data: Note[];
}

export const NotesList = ({ data }: NotesListProps) => {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <View
            style={[
              styles.cardIconPlaceholder,
              { backgroundColor: "#FEF3C7", borderColor: "#FDE68A" },
            ]}
          />
          <View style={styles.cardInfo}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDate}>{item.date}</Text>
            </View>
            <Text style={styles.cardSubtitle} numberOfLines={1}>
              {item.preview}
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
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  cardIconPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    marginRight: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  cardInfo: {
    flex: 1,
  },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 2,
  },
  cardDate: {
    fontSize: 12,
    color: "#9CA3AF",
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#6B7280",
  },
});
