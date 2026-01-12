import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";

interface OptionRowProps {
  text: string;
  isCorrect: boolean;
  index: number;
  canRemove: boolean;
  onTextChange: (text: string) => void;
  onSetCorrect: () => void;
  onRemove: () => void;
}

const colors = {
  success: "#10B981",
  border: "#E2E8F0",
  textDark: "#1E293B",
  textMuted: "#64748B",
  textPlaceholder: "#94A3B8",
};

export const OptionRow = ({
  text,
  isCorrect,
  index,
  canRemove,
  onTextChange,
  onSetCorrect,
  onRemove,
}: OptionRowProps) => {
  return (
    <View style={styles.optionRow}>
      <TouchableOpacity
        style={[
          styles.correctToggle,
          isCorrect && {
            backgroundColor: colors.success,
            borderColor: colors.success,
          },
          !isCorrect && { borderColor: colors.border },
        ]}
        onPress={onSetCorrect}
      >
        {isCorrect && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
      </TouchableOpacity>

      <TextInput
        style={[styles.optionInput, { color: colors.textDark }]}
        placeholder={`Option ${index + 1}`}
        placeholderTextColor={colors.textPlaceholder}
        value={text}
        onChangeText={onTextChange}
      />

      {canRemove && (
        <TouchableOpacity style={styles.removeOptionBtn} onPress={onRemove}>
          <Ionicons name="close-circle" size={20} color={colors.textMuted} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  correctToggle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  optionInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: "#F8FAFC",
  },
  removeOptionBtn: {
    padding: 4,
  },
});
