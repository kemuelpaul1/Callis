import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface QuizInfoCardProps {
  title: string;
  description?: string | null;
  questionCount: number;
  bestScore?: string | null; // Stored as "12/15" format
  lastPlayed?: string | null;
}

const colors = {
  primary: "#4F46E5",
  primaryLight: "#EEF2FF",
  success: "#10B981",
  successLight: "#D1FAE5",
  warning: "#F59E0B",
  warningLight: "#FEF3C7",
  textDark: "#1E293B",
  textMuted: "#64748B",
  cardBg: "#FFFFFF",
};

export const QuizInfoCard = ({
  title,
  description,
  questionCount,
  bestScore,
  lastPlayed,
}: QuizInfoCardProps) => {
  const hasStats =
    questionCount > 0 || bestScore !== null || lastPlayed !== null;

  return (
    <View style={[styles.infoCard, { backgroundColor: colors.cardBg }]}>
      <Text style={[styles.quizTitle, { color: colors.textDark }]}>
        {title}
      </Text>
      {description && (
        <Text style={[styles.quizDescription, { color: colors.textMuted }]}>
          {description}
        </Text>
      )}

      {hasStats ? (
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <View
              style={[
                styles.statIcon,
                { backgroundColor: colors.primaryLight },
              ]}
            >
              <Ionicons
                name="layers-outline"
                size={16}
                color={colors.primary}
              />
            </View>
            <View>
              <Text style={[styles.statValue, { color: colors.textDark }]}>
                {questionCount}
              </Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>
                Questions
              </Text>
            </View>
          </View>

          {bestScore !== undefined && bestScore !== null && (
            <View style={styles.statItem}>
              <View
                style={[
                  styles.statIcon,
                  { backgroundColor: colors.successLight },
                ]}
              >
                <Ionicons
                  name="trophy-outline"
                  size={16}
                  color={colors.success}
                />
              </View>
              <View>
                <Text style={[styles.statValue, { color: colors.textDark }]}>
                  {bestScore}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textMuted }]}>
                  Best Score
                </Text>
              </View>
            </View>
          )}

          {lastPlayed && (
            <View style={styles.statItem}>
              <View
                style={[
                  styles.statIcon,
                  { backgroundColor: colors.warningLight },
                ]}
              >
                <Ionicons
                  name="time-outline"
                  size={16}
                  color={colors.warning}
                />
              </View>
              <View>
                <Text style={[styles.statValue, { color: colors.textDark }]}>
                  {lastPlayed}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textMuted }]}>
                  Last Played
                </Text>
              </View>
            </View>
          )}
        </View>
      ) : (
        <View style={styles.emptyStats}>
          <Ionicons
            name="document-text-outline"
            size={32}
            color={colors.textMuted}
          />
          <Text style={[styles.emptyStatsText, { color: colors.textMuted }]}>
            No questions yet
          </Text>
          <Text style={[styles.emptyStatsHint, { color: colors.textMuted }]}>
            Add questions to start practicing
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  infoCard: {
    marginHorizontal: 16,
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  quizTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
  },
  quizDescription: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: {
    fontSize: 14,
    fontWeight: "600",
  },
  statLabel: {
    fontSize: 11,
  },
  emptyStats: {
    alignItems: "center",
    paddingVertical: 16,
  },
  emptyStatsText: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 8,
  },
  emptyStatsHint: {
    fontSize: 12,
    marginTop: 4,
  },
});
