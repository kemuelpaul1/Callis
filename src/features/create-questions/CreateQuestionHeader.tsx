import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface CreateQuestionHeaderProps {
  questionCount: number;
  isSaving: boolean;
  canSave: boolean;
  onCancel: () => void;
  onSave: () => void;
}

const colors = {
  primary: "#4F46E5",
  textDark: "#1E293B",
  textMuted: "#64748B",
};

export const CreateQuestionHeader = ({
  questionCount,
  isSaving,
  canSave,
  onCancel,
  onSave,
}: CreateQuestionHeaderProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
      <TouchableOpacity style={styles.headerButton} onPress={onCancel}>
        <Text style={[styles.cancelText, { color: colors.textMuted }]}>
          Cancel
        </Text>
      </TouchableOpacity>

      <View style={styles.headerCenter}>
        <Text style={[styles.headerTitle, { color: colors.textDark }]}>
          Add Questions
        </Text>
        <Text style={[styles.headerSubtitle, { color: colors.textMuted }]}>
          {questionCount} question{questionCount !== 1 ? "s" : ""}
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.saveButton,
          {
            backgroundColor: colors.primary,
            opacity: canSave && !isSaving ? 1 : 0.5,
          },
        ]}
        onPress={onSave}
        disabled={!canSave || isSaving}
      >
        {isSaving ? (
          <ActivityIndicator size="small" color="#FFFFFF" />
        ) : (
          <Text style={styles.saveButtonText}>Save All</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  headerButton: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  cancelText: {
    fontSize: 16,
    fontWeight: "500",
  },
  headerCenter: {
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  saveButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
});
