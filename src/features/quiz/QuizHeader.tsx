import { AntDesign, Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface QuizHeaderProps {
  onBack: () => void;
  onHistory: () => void;
  onMore?: () => void;
}

const colors = {
  textDark: "#1E293B",
};

export const QuizHeader = ({ onBack, onHistory, onMore }: QuizHeaderProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Ionicons name="chevron-down" size={24} color={colors.textDark} />
      </TouchableOpacity>
      <View style={{ flex: 1 }} />
      <TouchableOpacity onPress={onHistory} style={styles.iconButton}>
        <AntDesign name="history" size={24} color={colors.textDark} />
      </TouchableOpacity>
      {onMore && (
        <TouchableOpacity style={styles.iconButton} onPress={onMore}>
          <Ionicons
            name="ellipsis-horizontal"
            size={24}
            color={colors.textDark}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
});
