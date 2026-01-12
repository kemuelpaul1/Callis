import {
  useCreateQuizAttempt,
  useQuizQuestions,
} from "@/src/features/create-questions";
import {
  FeedbackBanner,
  OptionButton,
  QuestionView,
  QuizProgressHeader,
  ResultsModal,
} from "@/src/features/start-quiz";
import { useAuth } from "@/src/providers/AuthProvider";
import { generateId } from "@/src/shared/utils/id";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type AnswerRecord = {
  questionId: string;
  selectedOption: string;
  correctAnswer: string;
  isCorrect: boolean;
};

export default function StartQuizScreen() {
  const { id } = useLocalSearchParams();
  const quizId = typeof id === "string" ? id : id?.[0];
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { session } = useAuth();

  const { data: questions, isLoading } = useQuizQuestions(quizId);
  const createAttemptMutation = useCreateQuizAttempt();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [startTime] = useState(Date.now());
  const [elapsedTime, setElapsedTime] = useState(0);

  // Colors
  const primary = "#4F46E5";
  const background = "#F8FAFC";
  const textMuted = "#64748B";

  // Parse options from stored data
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

  if (isLoading) {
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

  if (!questions || questions.length === 0) {
    return (
      <View
        style={[
          styles.container,
          styles.centered,
          { backgroundColor: background },
        ]}
      >
        <Text style={{ color: textMuted }}>No questions in this quiz</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backLink}>
          <Text style={{ color: primary }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const currentQuestion = questions[currentIndex];
  const options = parseOptions(currentQuestion.options);
  const totalQuestions = questions.length;
  const isLastQuestion = currentIndex === totalQuestions - 1;

  const handleSelectOption = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
  };

  const handleCheckAnswer = () => {
    if (!selectedOption) return;
    setIsAnswered(true);
  };

  const handleNext = () => {
    const isCorrect = selectedOption === currentQuestion.correctAnswer;

    // Record answer
    const newAnswer: AnswerRecord = {
      questionId: currentQuestion.id,
      selectedOption: selectedOption || "",
      correctAnswer: currentQuestion.correctAnswer,
      isCorrect,
    };
    setAnswers((prev) => [...prev, newAnswer]);

    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    if (isLastQuestion) {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      setElapsedTime(elapsed);

      // Save attempt
      if (session?.user?.id && quizId) {
        const finalScore = isCorrect ? score + 1 : score;
        createAttemptMutation.mutate({
          id: generateId(),
          userId: session.user.id,
          quizId,
          score: `${finalScore}/${totalQuestions}`,
          answers_jsonb: JSON.stringify([...answers, newAnswer]),
          createdAt: new Date().toISOString(),
          syncStatus: "created",
        });
      }

      setShowResults(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setAnswers([]);
    setShowResults(false);
  };

  const handleClose = () => {
    setShowResults(false);
    router.back();
  };

  const getOptionState = (option: string) => {
    if (!isAnswered) {
      return selectedOption === option ? "selected" : "default";
    }
    if (option === currentQuestion.correctAnswer) return "correct";
    if (option === selectedOption && option !== currentQuestion.correctAnswer)
      return "incorrect";
    return "default";
  };

  return (
    <View style={[styles.container, { backgroundColor: background }]}>
      <StatusBar barStyle="dark-content" />

      <QuizProgressHeader
        currentIndex={currentIndex}
        totalQuestions={totalQuestions}
        onClose={() => router.back()}
      />

      <View style={styles.content}>
        <QuestionView
          questionNumber={currentIndex + 1}
          questionText={currentQuestion.question}
        />

        <View style={styles.optionsContainer}>
          {options.map((option, index) => (
            <OptionButton
              key={index}
              option={option}
              letterIndex={index}
              state={getOptionState(option)}
              onPress={() => handleSelectOption(option)}
              disabled={isAnswered}
            />
          ))}
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
        {!isAnswered ? (
          <TouchableOpacity
            style={[
              styles.actionButton,
              { backgroundColor: selectedOption ? primary : "#E2E8F0" },
            ]}
            onPress={handleCheckAnswer}
            disabled={!selectedOption}
          >
            <Text
              style={[
                styles.actionButtonText,
                { color: selectedOption ? "#FFFFFF" : textMuted },
              ]}
            >
              Check Answer
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.answeredActions}>
            <FeedbackBanner
              isCorrect={selectedOption === currentQuestion.correctAnswer}
              correctAnswer={currentQuestion.correctAnswer}
            />

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: primary }]}
              onPress={handleNext}
            >
              <Text style={[styles.actionButtonText, { color: "#FFFFFF" }]}>
                {isLastQuestion ? "Finish Quiz" : "Next Question"}
              </Text>
              <Ionicons
                name={isLastQuestion ? "checkmark" : "arrow-forward"}
                size={20}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <ResultsModal
        visible={showResults}
        score={score}
        totalQuestions={totalQuestions}
        elapsedTime={elapsedTime}
        onRetry={handleRetry}
        onClose={handleClose}
      />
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
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  optionsContainer: {
    gap: 0, // OptionButton has marginBottom
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 56,
    borderRadius: 16,
    gap: 8,
  },
  actionButtonText: {
    fontSize: 17,
    fontWeight: "700",
  },
  answeredActions: {
    gap: 12,
  },
});
