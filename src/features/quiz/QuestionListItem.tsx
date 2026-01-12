import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface QuestionListItemProps {
  question: string;
  optionsCount: number;
  index: number;
  onPress?: () => void;
}

const colors = {
  primary: "#4F46E5",
  primaryLight: "#EEF2FF",
  textDark: "#1E293B",
  textMuted: "#64748B",
  cardBg: "#FFFFFF",
};

export const QuestionListItem = ({
  question,
  optionsCount,
  index,
  onPress,
}: QuestionListItemProps) => {
  return (
    <TouchableOpacity
      style={[styles.questionCard, { backgroundColor: colors.cardBg }]}
      activeOpacity={0.7}
      onPress={onPress}
    >
      <View
        style={[
          styles.questionNumber,
          { backgroundColor: colors.primaryLight },
        ]}
      >
        <Text style={[styles.questionNumberText, { color: colors.primary }]}>
          {index + 1}
        </Text>
      </View>
      <View style={styles.questionContent}>
        <Text
          style={[styles.questionText, { color: colors.textDark }]}
          numberOfLines={2}
        >
          {question}
        </Text>
        <Text style={[styles.questionMeta, { color: colors.textMuted }]}>
          {optionsCount} options
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  questionCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  questionNumber: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  questionNumberText: {
    fontSize: 16,
    fontWeight: "700",
  },
  questionContent: {
    flex: 1,
  },
  questionText: {
    fontSize: 15,
    fontWeight: "500",
    marginBottom: 4,
    lineHeight: 20,
  },
  questionMeta: {
    fontSize: 12,
  },
});
