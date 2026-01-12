import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface ResultsModalProps {
  visible: boolean;
  score: number;
  totalQuestions: number;
  elapsedTime: number;
  onReview?: () => void;
  onRetry: () => void;
  onClose: () => void;
}

const colors = {
  primary: "#4F46E5",
  primaryLight: "#EEF2FF",
  success: "#10B981",
  successLight: "#D1FAE5",
  warning: "#F59E0B",
  warningLight: "#FEF3C7",
  danger: "#EF4444",
  dangerLight: "#FEE2E2",
  textDark: "#1E293B",
  textMuted: "#64748B",
  cardBg: "#FFFFFF",
};

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

const getResultData = (percentage: number) => {
  if (percentage >= 80)
    return { emoji: "🎉", message: "Excellent!", color: colors.success };
  if (percentage >= 50)
    return { emoji: "👍", message: "Good job!", color: colors.warning };
  return { emoji: "💪", message: "Keep practicing!", color: colors.danger };
};

export const ResultsModal = ({
  visible,
  score,
  totalQuestions,
  elapsedTime,
  onReview,
  onRetry,
  onClose,
}: ResultsModalProps) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  const resultData = getResultData(percentage);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: colors.cardBg }]}>
          <View style={styles.modalHandle} />

          <Text style={styles.resultEmoji}>{resultData.emoji}</Text>
          <Text style={[styles.resultMessage, { color: colors.textDark }]}>
            {resultData.message}
          </Text>
          <Text style={[styles.resultSubtext, { color: colors.textMuted }]}>
            You completed the quiz!
          </Text>

          {/* Stats Grid */}
          <View style={styles.statsGrid}>
            <View
              style={[
                styles.statCard,
                { backgroundColor: colors.primaryLight },
              ]}
            >
              <View
                style={[styles.statIconBg, { backgroundColor: colors.primary }]}
              >
                <Ionicons name="trophy" size={18} color="#FFFFFF" />
              </View>
              <Text style={[styles.statCardValue, { color: colors.textDark }]}>
                {score}/{totalQuestions}
              </Text>
              <Text style={[styles.statCardLabel, { color: colors.textMuted }]}>
                Score
              </Text>
            </View>

            <View
              style={[
                styles.statCard,
                {
                  backgroundColor:
                    percentage >= 80
                      ? colors.successLight
                      : percentage >= 50
                      ? colors.warningLight
                      : colors.dangerLight,
                },
              ]}
            >
              <View
                style={[
                  styles.statIconBg,
                  { backgroundColor: resultData.color },
                ]}
              >
                <Ionicons name="analytics" size={18} color="#FFFFFF" />
              </View>
              <Text style={[styles.statCardValue, { color: colors.textDark }]}>
                {percentage}%
              </Text>
              <Text style={[styles.statCardLabel, { color: colors.textMuted }]}>
                Accuracy
              </Text>
            </View>

            <View style={[styles.statCard, { backgroundColor: "#F0F9FF" }]}>
              <View style={[styles.statIconBg, { backgroundColor: "#0EA5E9" }]}>
                <Ionicons name="time" size={18} color="#FFFFFF" />
              </View>
              <Text style={[styles.statCardValue, { color: colors.textDark }]}>
                {formatTime(elapsedTime)}
              </Text>
              <Text style={[styles.statCardLabel, { color: colors.textMuted }]}>
                Time
              </Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.modalActions}>
            {onReview && (
              <TouchableOpacity
                style={[
                  styles.reviewButton,
                  { backgroundColor: colors.primaryLight },
                ]}
                onPress={onReview}
              >
                <Ionicons
                  name="document-text-outline"
                  size={20}
                  color={colors.primary}
                />
                <Text
                  style={[styles.reviewButtonText, { color: colors.primary }]}
                >
                  Review Answers
                </Text>
              </TouchableOpacity>
            )}

            <View style={styles.bottomButtonRow}>
              <TouchableOpacity
                style={[styles.modalButton, styles.secondaryButton]}
                onPress={onClose}
              >
                <Ionicons
                  name="home-outline"
                  size={20}
                  color={colors.textMuted}
                />
                <Text
                  style={[styles.modalButtonText, { color: colors.textMuted }]}
                >
                  Done
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.modalButton,
                  styles.primaryButton,
                  { backgroundColor: colors.primary },
                ]}
                onPress={onRetry}
              >
                <Ionicons name="refresh" size={20} color="#FFFFFF" />
                <Text style={[styles.modalButtonText, { color: "#FFFFFF" }]}>
                  Try Again
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    paddingBottom: 36,
    alignItems: "center",
  },
  modalHandle: {
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#E2E8F0",
    marginBottom: 20,
  },
  resultEmoji: {
    fontSize: 56,
    marginBottom: 8,
  },
  resultMessage: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 4,
  },
  resultSubtext: {
    fontSize: 14,
    marginBottom: 24,
  },
  statsGrid: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
    width: "100%",
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
  },
  statIconBg: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  statCardValue: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 2,
  },
  statCardLabel: {
    fontSize: 12,
  },
  modalActions: {
    width: "100%",
    gap: 12,
  },
  reviewButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 52,
    borderRadius: 14,
    gap: 10,
  },
  reviewButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  bottomButtonRow: {
    flexDirection: "row",
    gap: 12,
  },
  modalButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 52,
    borderRadius: 14,
    gap: 8,
  },
  secondaryButton: {
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
  },
  primaryButton: {},
  modalButtonText: {
    fontSize: 15,
    fontWeight: "600",
  },
});
