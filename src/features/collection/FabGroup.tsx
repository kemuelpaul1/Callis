import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface FabGroupProps {
  onPressPlus?: () => void;
  onPressPlay?: () => void;
  showPlay?: boolean;
}

export const FabGroup = ({
  onPressPlus,
  onPressPlay,
  showPlay = true,
}: FabGroupProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { bottom: insets.bottom > 0 ? insets.bottom + 20 : 30 },
      ]}
    >
      {/* Plus Button - Secondary Action (only if Play is shown, otherwise it might be primary, but design says 2 buttons) 
          Wait, if showPlay is false, maybe Plus becomes the only one? 
          For now, I'll keep the structure.
      */}

      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={onPressPlus}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={24} color="#000000" />
      </TouchableOpacity>

      {/* Play Button - Primary Action */}
      {showPlay && (
        <TouchableOpacity
          style={[styles.button, styles.primaryButton]}
          onPress={onPressPlay}
          activeOpacity={0.8}
        >
          <Ionicons name="play" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    right: 20,
    alignItems: "center",
    gap: 16,
    zIndex: 100,
  },
  button: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
  },
  primaryButton: {
    backgroundColor: "#6366F1", // Indigo/Primary color
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  secondaryButton: {
    backgroundColor: "#ffffffff", // Light gray/Secondary
  },
});
