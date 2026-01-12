import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { OptionRow } from "./OptionRow";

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

interface QuestionCardProps {
  question: Question;
  index: number;
  canDelete: boolean;
  onQuestionTextChange: (text: string) => void;
  onRemoveQuestion: () => void;
  onOptionChange: (optionId: string, text: string) => void;
  onSetCorrect: (optionId: string) => void;
  onAddOption: () => void;
  onRemoveOption: (optionId: string) => void;
}

const colors = {
  primary: "#4F46E5",
  primaryLight: "#EEF2FF",
  danger: "#EF4444",
  dangerLight: "#FEE2E2",
  textDark: "#1E293B",
  textMuted: "#64748B",
  textPlaceholder: "#94A3B8",
  border: "#E2E8F0",
  cardBg: "#FFFFFF",
};

export const QuestionCard = ({
  question,
  index,
  canDelete,
  onQuestionTextChange,
  onRemoveQuestion,
  onOptionChange,
  onSetCorrect,
  onAddOption,
  onRemoveOption,
}: QuestionCardProps) => {
  return (
    <View style={[styles.questionCard, { backgroundColor: colors.cardBg }]}>
      {/* Question Header */}
      <View style={styles.questionHeader}>
        <View
          style={[
            styles.questionBadge,
            { backgroundColor: colors.primaryLight },
          ]}
        >
          <Text style={[styles.questionBadgeText, { color: colors.primary }]}>
            Q{index + 1}
          </Text>
        </View>
        {canDelete && (
          <TouchableOpacity
            style={[
              styles.deleteQuestionBtn,
              { backgroundColor: colors.dangerLight },
            ]}
            onPress={onRemoveQuestion}
          >
            <Ionicons name="trash-outline" size={16} color={colors.danger} />
          </TouchableOpacity>
        )}
      </View>

      {/* Question Input */}
      <TextInput
        style={[
          styles.questionInput,
          { color: colors.textDark, borderColor: colors.border },
        ]}
        placeholder="Enter your question..."
        placeholderTextColor={colors.textPlaceholder}
        multiline
        value={question.text}
        onChangeText={onQuestionTextChange}
        textAlignVertical="top"
      />

      {/* Options Label */}
      <View style={styles.optionsHeader}>
        <Text style={[styles.optionsLabel, { color: colors.textMuted }]}>
          Answer Options
        </Text>
        <Text style={[styles.optionsHint, { color: colors.textPlaceholder }]}>
          Tap circle for correct
        </Text>
      </View>

      {/* Options List */}
      <View style={styles.optionsContainer}>
        {question.options.map((option, optIndex) => (
          <OptionRow
            key={option.id}
            text={option.text}
            isCorrect={option.isCorrect}
            index={optIndex}
            canRemove={question.options.length > 2}
            onTextChange={(text) => onOptionChange(option.id, text)}
            onSetCorrect={() => onSetCorrect(option.id)}
            onRemove={() => onRemoveOption(option.id)}
          />
        ))}
      </View>

      {/* Add Option Button */}
      <TouchableOpacity style={styles.addOptionBtn} onPress={onAddOption}>
        <Ionicons name="add" size={18} color={colors.primary} />
        <Text style={[styles.addOptionText, { color: colors.primary }]}>
          Add Option
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  questionCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  questionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  questionBadge: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  questionBadgeText: {
    fontSize: 13,
    fontWeight: "700",
  },
  deleteQuestionBtn: {
    padding: 8,
    borderRadius: 10,
  },
  questionInput: {
    fontSize: 17,
    lineHeight: 24,
    minHeight: 80,
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
  },
  optionsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  optionsLabel: {
    fontSize: 13,
    fontWeight: "600",
  },
  optionsHint: {
    fontSize: 11,
  },
  optionsContainer: {
    gap: 10,
  },
  addOptionBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 14,
    paddingVertical: 10,
    gap: 6,
  },
  addOptionText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
