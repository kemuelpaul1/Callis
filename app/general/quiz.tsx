import {
  useBestScore,
  useLatestAttempt,
  useQuizQuestions,
} from "@/src/features/create-questions";
import {
  QuestionListItem,
  QuizHeader,
  QuizInfoCard,
} from "@/src/features/quiz";
import { getQuizById, Quiz } from "@/src/services/local/quiz.local.service";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function QuizScreen() {
  const { id } = useLocalSearchParams();
  const quizId = typeof id === "string" ? id : id?.[0];
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const { data: questions, isLoading: questionsLoading } =
    useQuizQuestions(quizId);
  const { data: bestScore } = useBestScore(quizId);
  const { data: latestAttempt } = useLatestAttempt(quizId);

  // Colors
  const primary = "#4F46E5";
  const background = "#F8FAFC";
  const textDark = "#1E293B";
  const textMuted = "#64748B";

  // Fetch quiz data
  useEffect(() => {
    const fetchQuiz = async () => {
      if (!quizId) return;
      try {
        const data = await getQuizById(quizId);
        setQuiz(data);
      } catch (error) {
        console.error("Failed to fetch quiz:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [quizId]);

  const parseOptions = (options: unknown): string[] => {
    if (Array.isArray(options)) return options;
    if (typeof options === "string") {
      try {
        return JSON.parse(options);
      } catch {
        return [];
      }
    }
    return [];
  };

  if (loading || questionsLoading) {
    return (
      <View
        style={[
          styles.container,
          styles.centered,
          { backgroundColor: background },
        ]}
      >
        <ActivityIndicator size="large" color={primary} />
      </View>
    );
  }

  if (!quiz) {
    return (
      <View
        style={[
          styles.container,
          styles.centered,
          { backgroundColor: background },
        ]}
      >
        <Text style={{ color: textMuted }}>Quiz not found</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backLink}>
          <Text style={{ color: primary }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const questionCount = questions?.length || 0;
  const hasQuestions = questionCount > 0;

  return (
    <View style={[styles.container, { backgroundColor: background }]}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <QuizHeader
        onBack={() => router.back()}
        onHistory={() =>
          router.push({
            pathname: "/general/quiz-attempts",
            params: { id: quizId },
          })
        }
      />

      {/* Quiz Info Card */}
      <QuizInfoCard
        title={quiz.title}
        description={quiz.description}
        questionCount={questionCount}
        bestScore={bestScore}
        lastPlayed={
          latestAttempt?.createdAt
            ? new Date(latestAttempt.createdAt).toLocaleDateString()
            : null
        }
      />

      {/* Section Header */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: textDark }]}>
          Questions
        </Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() =>
            router.push({
              pathname: "/general/create-question",
              params: { id: quizId },
            })
          }
        >
          <Ionicons name="add-circle" size={28} color={primary} />
        </TouchableOpacity>
      </View>

      {/* Questions List */}
      {hasQuestions ? (
        <FlatList
          data={questions}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <QuestionListItem
              question={item.question}
              optionsCount={parseOptions(item.options).length}
              index={index}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyList}>
          <Ionicons name="help-circle-outline" size={48} color={textMuted} />
          <Text style={[styles.emptyText, { color: textMuted }]}>
            No questions yet
          </Text>
          <Text style={[styles.emptyHint, { color: textMuted }]}>
            Tap the + button above to add your first question
          </Text>
        </View>
      )}

      {/* Bottom Play Button - only show if has questions */}
      {hasQuestions && (
        <View
          style={[
            styles.bottomContainer,
            { paddingBottom: insets.bottom + 16 },
          ]}
        >
          <TouchableOpacity
            style={[styles.playButton, { backgroundColor: primary }]}
            activeOpacity={0.9}
            onPress={() => {
              router.push({
                pathname: "/general/start-quiz",
                params: { id: quizId },
              });
            }}
          >
            <Ionicons name="play" size={24} color="#FFFFFF" />
            <Text style={styles.playButtonText}>Start Quiz</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    justifyContent: "center",
    alignItems: "center",
  },
  backLink: {
    marginTop: 16,
    padding: 12,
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
  addButton: {
    padding: 4,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  emptyList: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 100,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 12,
  },
  emptyHint: {
    fontSize: 13,
    marginTop: 4,
    textAlign: "center",
    paddingHorizontal: 40,
  },
  bottomContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 16,
    backgroundColor: "rgba(248, 250, 252, 0.95)",
  },
  playButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 56,
    borderRadius: 16,
    gap: 10,
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  playButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
});
