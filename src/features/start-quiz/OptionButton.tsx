import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type OptionState = "default" | "selected" | "correct" | "incorrect";

interface OptionButtonProps {
  option: string;
  letterIndex: number;
  state: OptionState;
  onPress: () => void;
  disabled?: boolean;
}

const colors = {
  primary: "#4F46E5",
  primaryLight: "#EEF2FF",
  success: "#10B981",
  successLight: "#D1FAE5",
  danger: "#EF4444",
  dangerLight: "#FEE2E2",
  textDark: "#1E293B",
  textMuted: "#64748B",
  cardBg: "#FFFFFF",
  border: "#E2E8F0",
};

const getStyleByState = (state: OptionState) => {
  switch (state) {
    case "selected":
      return { bg: colors.primaryLight, border: colors.primary };
    case "correct":
      return { bg: colors.successLight, border: colors.success };
    case "incorrect":
      return { bg: colors.dangerLight, border: colors.danger };
    default:
      return { bg: colors.cardBg, border: colors.border };
  }
};

export const OptionButton = ({
  option,
  letterIndex,
  state,
  onPress,
  disabled,
}: OptionButtonProps) => {
  const style = getStyleByState(state);
  const letter = String.fromCharCode(65 + letterIndex);

  const renderIcon = () => {
    if (state === "correct") {
      return (
        <Ionicons name="checkmark-circle" size={24} color={colors.success} />
      );
    }
    if (state === "incorrect") {
      return <Ionicons name="close-circle" size={24} color={colors.danger} />;
    }
    return null;
  };

  return (
    <TouchableOpacity
      style={[
        styles.optionCard,
        { backgroundColor: style.bg, borderColor: style.border },
      ]}
      onPress={onPress}
      activeOpacity={disabled ? 1 : 0.7}
      disabled={disabled}
    >
      <View
        style={[
          styles.optionLetter,
          {
            backgroundColor: state === "selected" ? colors.primary : "#F1F5F9",
          },
        ]}
      >
        <Text
          style={[
            styles.optionLetterText,
            {
              color: state === "selected" ? "#FFFFFF" : colors.textMuted,
            },
          ]}
        >
          {letter}
        </Text>
      </View>
      <Text
        style={[
          styles.optionText,
          {
            color: colors.textDark,
            fontWeight: state === "selected" ? "600" : "500",
          },
        ]}
      >
        {option}
      </Text>
      {renderIcon() && <View style={styles.optionIcon}>{renderIcon()}</View>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  optionCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    borderWidth: 2,
    marginBottom: 12,
  },
  optionLetter: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  optionLetterText: {
    fontSize: 15,
    fontWeight: "700",
  },
  optionText: {
    flex: 1,
    fontSize: 16,
  },
  optionIcon: {
    marginLeft: 8,
  },
});
