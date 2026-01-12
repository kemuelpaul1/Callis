import {
  CreateQuestionHeader,
  QuestionCard,
  useCreateQuestions,
} from "@/src/features/create-questions";
import { useAuth } from "@/src/providers/AuthProvider";
import { generateId } from "@/src/shared/utils/id";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  LayoutAnimation,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  UIManager,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Enable LayoutAnimation on Android
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type Option = {
  id: string;
  text: string;
  isCorrect: boolean;
};

type Question = {
  id: string;
  text: string;
  options: Option[];
};

export default function CreateQuestionScreen() {
  const { id } = useLocalSearchParams(); // quizId
  const quizId = typeof id === "string" ? id : id?.[0];
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { session } = useAuth();
  const createQuestionsMutation = useCreateQuestions();

  // State for multiple questions
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: "1",
      text: "",
      options: [
        { id: "1-1", text: "", isCorrect: false },
        { id: "1-2", text: "", isCorrect: false },
      ],
    },
  ]);

  // Colors
  const primary = "#4F46E5";
  const background = "#F8FAFC";
  const cardBg = "#FFFFFF";

  // Question handlers
  const handleAddQuestion = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    const newId = Date.now().toString();
    setQuestions([
      ...questions,
      {
        id: newId,
        text: "",
        options: [
          { id: `${newId}-1`, text: "", isCorrect: false },
          { id: `${newId}-2`, text: "", isCorrect: false },
        ],
      },
    ]);
  };

  const handleRemoveQuestion = (questionId: string) => {
    if (questions.length <= 1) return;
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setQuestions(questions.filter((q) => q.id !== questionId));
  };

  const handleQuestionTextChange = (questionId: string, text: string) => {
    setQuestions(
      questions.map((q) => (q.id === questionId ? { ...q, text } : q))
    );
  };

  // Option handlers
  const handleOptionChange = (
    questionId: string,
    optionId: string,
    text: string
  ) => {
    setQuestions(
      questions.map((q) =>
        q.id === questionId
          ? {
              ...q,
              options: q.options.map((opt) =>
                opt.id === optionId ? { ...opt, text } : opt
              ),
            }
          : q
      )
    );
  };

  const handleSetCorrect = (questionId: string, optionId: string) => {
    setQuestions(
      questions.map((q) =>
        q.id === questionId
          ? {
              ...q,
              options: q.options.map((opt) => ({
                ...opt,
                isCorrect: opt.id === optionId,
              })),
            }
          : q
      )
    );
  };

  const handleAddOption = (questionId: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setQuestions(
      questions.map((q) =>
        q.id === questionId
          ? {
              ...q,
              options: [
                ...q.options,
                { id: Date.now().toString(), text: "", isCorrect: false },
              ],
            }
          : q
      )
    );
  };

  const handleRemoveOption = (questionId: string, optionId: string) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === questionId) {
          if (q.options.length <= 2) return q;
          return { ...q, options: q.options.filter((o) => o.id !== optionId) };
        }
        return q;
      })
    );
  };

  // Validation
  const isValid = questions.every(
    (q) =>
      q.text.trim() &&
      q.options.some((o) => o.isCorrect) &&
      q.options.every((o) => o.text.trim())
  );

  // Save handler
  const handleSave = async () => {
    if (!isValid || !quizId || !session?.user?.id) return;

    const newMcqs = questions.map((q) => ({
      id: generateId(),
      userId: session.user.id,
      quizId: quizId,
      question: q.text,
      options: q.options.map((o) => o.text),
      correctAnswer: q.options.find((o) => o.isCorrect)?.text || "",
      createdAt: new Date().toISOString(),
      syncStatus: "created" as const,
    }));

    createQuestionsMutation.mutate(newMcqs, {
      onSuccess: () => {
        router.back();
      },
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: background }]}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <CreateQuestionHeader
        questionCount={questions.length}
        isSaving={createQuestionsMutation.isPending}
        canSave={isValid}
        onCancel={() => router.back()}
        onSave={handleSave}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: insets.bottom + 100 },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {questions.map((question, qIndex) => (
            <QuestionCard
              key={question.id}
              question={question}
              index={qIndex}
              canDelete={questions.length > 1}
              onQuestionTextChange={(text) =>
                handleQuestionTextChange(question.id, text)
              }
              onRemoveQuestion={() => handleRemoveQuestion(question.id)}
              onOptionChange={(optionId, text) =>
                handleOptionChange(question.id, optionId, text)
              }
              onSetCorrect={(optionId) =>
                handleSetCorrect(question.id, optionId)
              }
              onAddOption={() => handleAddOption(question.id)}
              onRemoveOption={(optionId) =>
                handleRemoveOption(question.id, optionId)
              }
            />
          ))}

          {/* Add Question Button */}
          <TouchableOpacity
            style={[
              styles.addQuestionButton,
              { borderColor: primary, backgroundColor: cardBg },
            ]}
            onPress={handleAddQuestion}
          >
            <Ionicons name="add-circle" size={24} color={primary} />
            <Text style={[styles.addQuestionText, { color: primary }]}>
              Add Another Question
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  addQuestionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: "dashed",
    gap: 10,
    marginTop: 4,
  },
  addQuestionText: {
    fontSize: 16,
    fontWeight: "700",
  },
});
