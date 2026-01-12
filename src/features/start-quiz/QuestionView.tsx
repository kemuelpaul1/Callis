import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface QuestionViewProps {
  questionNumber: number;
  questionText: string;
}

const colors = {
  textDark: "#1E293B",
  textMuted: "#64748B",
  cardBg: "#FFFFFF",
};

export const QuestionView = ({
  questionNumber,
  questionText,
}: QuestionViewProps) => {
  return (
    <View style={[styles.questionCard, { backgroundColor: colors.cardBg }]}>
      <Text style={[styles.questionLabel, { color: colors.textMuted }]}>
        Question {questionNumber}
      </Text>
      <Text style={[styles.questionText, { color: colors.textDark }]}>
        {questionText}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  questionCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  questionLabel: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  questionText: {
    fontSize: 22,
    fontWeight: "700",
    lineHeight: 30,
  },
});
