import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface QuizProgressHeaderProps {
  currentIndex: number;
  totalQuestions: number;
  onClose: () => void;
}

const colors = {
  primary: "#4F46E5",
  primaryLight: "#EEF2FF",
  textDark: "#1E293B",
};

export const QuizProgressHeader = ({
  currentIndex,
  totalQuestions,
  onClose,
}: QuizProgressHeaderProps) => {
  const insets = useSafeAreaInsets();
  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <Ionicons name="close" size={24} color={colors.textDark} />
      </TouchableOpacity>

      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress}%`, backgroundColor: colors.primary },
            ]}
          />
        </View>
      </View>

      <View
        style={[styles.counterBadge, { backgroundColor: colors.primaryLight }]}
      >
        <Text style={[styles.counterText, { color: colors.primary }]}>
          {currentIndex + 1}/{totalQuestions}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 12,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  progressContainer: {
    flex: 1,
  },
  progressTrack: {
    height: 8,
    backgroundColor: "#E2E8F0",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  counterBadge: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  counterText: {
    fontSize: 13,
    fontWeight: "700",
  },
});
