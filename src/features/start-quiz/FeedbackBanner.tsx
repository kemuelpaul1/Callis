import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface FeedbackBannerProps {
  isCorrect: boolean;
  correctAnswer?: string;
}

const colors = {
  success: "#10B981",
  successLight: "#D1FAE5",
  danger: "#EF4444",
  dangerLight: "#FEE2E2",
};

export const FeedbackBanner = ({
  isCorrect,
  correctAnswer,
}: FeedbackBannerProps) => {
  return (
    <View
      style={[
        styles.feedbackBanner,
        {
          backgroundColor: isCorrect ? colors.successLight : colors.dangerLight,
        },
      ]}
    >
      <Ionicons
        name={isCorrect ? "checkmark-circle" : "close-circle"}
        size={20}
        color={isCorrect ? colors.success : colors.danger}
      />
      <Text
        style={[
          styles.feedbackText,
          { color: isCorrect ? colors.success : colors.danger },
        ]}
      >
        {isCorrect ? "Correct!" : `Wrong! The answer is ${correctAnswer}`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  feedbackBanner: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 12,
    gap: 10,
  },
  feedbackText: {
    fontSize: 15,
    fontWeight: "600",
    flex: 1,
  },
});
