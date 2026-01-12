import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Mock Data
const MOCK_ATTEMPTS = [
  {
    id: "1",
    score: 12,
    total: 15,
    date: "Today, 2:30 PM",
    duration: "3m 45s",
  },
  {
    id: "2",
    score: 10,
    total: 15,
    date: "Yesterday, 4:15 PM",
    duration: "4m 12s",
  },
  {
    id: "3",
    score: 8,
    total: 15,
    date: "Jan 10, 11:00 AM",
    duration: "5m 30s",
  },
  {
    id: "4",
    score: 14,
    total: 15,
    date: "Jan 9, 3:45 PM",
    duration: "2m 58s",
  },
  {
    id: "5",
    score: 11,
    total: 15,
    date: "Jan 8, 10:20 AM",
    duration: "4m 05s",
  },
];

export default function QuizAttemptsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // Colors
  const primary = "#4F46E5";
  const primaryLight = "#EEF2FF";
  const background = "#F8FAFC";
  const cardBg = "#FFFFFF";
  const textDark = "#1E293B";
  const textMuted = "#64748B";
  const success = "#10B981";
  const successLight = "#D1FAE5";
  const warning = "#F59E0B";
  const warningLight = "#FEF3C7";
  const danger = "#EF4444";
  const dangerLight = "#FEE2E2";

  const getScoreColor = (score: number, total: number) => {
    const percentage = (score / total) * 100;
    if (percentage >= 80) return { bg: successLight, text: success };
    if (percentage >= 50) return { bg: warningLight, text: warning };
    return { bg: dangerLight, text: danger };
  };

  // Calculate stats
  const totalAttempts = MOCK_ATTEMPTS.length;
  const bestScore = Math.max(...MOCK_ATTEMPTS.map((a) => a.score));
  const avgScore = Math.round(
    MOCK_ATTEMPTS.reduce((sum, a) => sum + a.score, 0) / totalAttempts
  );
  const totalQuestions = MOCK_ATTEMPTS[0]?.total || 15;

  const renderAttemptItem = ({
    item,
    index,
  }: {
    item: (typeof MOCK_ATTEMPTS)[0];
    index: number;
  }) => {
    const colors = getScoreColor(item.score, item.total);
    const isLatest = index === 0;

    return (
      <TouchableOpacity
        style={[styles.attemptCard, { backgroundColor: cardBg }]}
        activeOpacity={0.7}
      >
        {/* Score Badge */}
        <View style={[styles.scoreBadge, { backgroundColor: colors.bg }]}>
          <Text style={[styles.scoreText, { color: colors.text }]}>
            {item.score}/{item.total}
          </Text>
        </View>

        {/* Attempt Info */}
        <View style={styles.attemptInfo}>
          <View style={styles.attemptHeader}>
            <Text style={[styles.attemptDate, { color: textDark }]}>
              {item.date}
            </Text>
            {isLatest && (
              <View
                style={[styles.latestBadge, { backgroundColor: primaryLight }]}
              >
                <Text style={[styles.latestText, { color: primary }]}>
                  Latest
                </Text>
              </View>
            )}
          </View>
          <View style={styles.attemptMeta}>
            <Ionicons name="time-outline" size={14} color={textMuted} />
            <Text style={[styles.attemptDuration, { color: textMuted }]}>
              {item.duration}
            </Text>
          </View>
        </View>

        {/* Chevron */}
        <Ionicons name="chevron-forward" size={20} color={textMuted} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: background }]}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={[styles.header, { paddingTop: 12 }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-down" size={24} color={textDark} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: textDark }]}>
          Attempt History
        </Text>

        <View style={{ width: 40 }} />
      </View>

      {/* Stats Summary Card */}
      <View style={[styles.statsCard, { backgroundColor: cardBg }]}>
        <View style={styles.statBox}>
          <View style={[styles.statIconBox, { backgroundColor: primaryLight }]}>
            <Ionicons name="repeat-outline" size={18} color={primary} />
          </View>
          <Text style={[styles.statNumber, { color: textDark }]}>
            {totalAttempts}
          </Text>
          <Text style={[styles.statLabel, { color: textMuted }]}>Attempts</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statBox}>
          <View style={[styles.statIconBox, { backgroundColor: successLight }]}>
            <Ionicons name="trophy-outline" size={18} color={success} />
          </View>
          <Text style={[styles.statNumber, { color: textDark }]}>
            {bestScore}/{totalQuestions}
          </Text>
          <Text style={[styles.statLabel, { color: textMuted }]}>Best</Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statBox}>
          <View style={[styles.statIconBox, { backgroundColor: warningLight }]}>
            <Ionicons name="analytics-outline" size={18} color={warning} />
          </View>
          <Text style={[styles.statNumber, { color: textDark }]}>
            {avgScore}/{totalQuestions}
          </Text>
          <Text style={[styles.statLabel, { color: textMuted }]}>Average</Text>
        </View>
      </View>

      {/* Section Title */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: textDark }]}>
          All Attempts
        </Text>
        <Text style={[styles.sectionSubtitle, { color: textMuted }]}>
          Tap to review answers
        </Text>
      </View>

      {/* Attempts List */}
      <FlatList
        data={MOCK_ATTEMPTS}
        keyExtractor={(item) => item.id}
        renderItem={renderAttemptItem}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + 20 },
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons
              name="document-text-outline"
              size={48}
              color={textMuted}
            />
            <Text style={[styles.emptyText, { color: textMuted }]}>
              No attempts yet
            </Text>
            <Text style={[styles.emptySubtext, { color: textMuted }]}>
              Start a quiz to see your history here
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  statsCard: {
    flexDirection: "row",
    marginHorizontal: 16,
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  statBox: {
    flex: 1,
    alignItems: "center",
  },
  statIconBox: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
  },
  statDivider: {
    width: 1,
    backgroundColor: "#E2E8F0",
    marginVertical: 8,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  sectionSubtitle: {
    fontSize: 13,
  },
  listContent: {
    paddingHorizontal: 16,
  },
  attemptCard: {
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
  scoreBadge: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginRight: 14,
  },
  scoreText: {
    fontSize: 15,
    fontWeight: "700",
  },
  attemptInfo: {
    flex: 1,
  },
  attemptHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  attemptDate: {
    fontSize: 15,
    fontWeight: "600",
  },
  latestBadge: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  latestText: {
    fontSize: 11,
    fontWeight: "600",
  },
  attemptMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  attemptDuration: {
    fontSize: 13,
  },
  emptyState: {
    alignItems: "center",
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    marginTop: 4,
  },
});
