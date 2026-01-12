import { ICON_NAMES } from "@/src/constants/icons";
import { lightColors } from "@/src/theme/colors";
import React from "react";
import { Pressable, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import CustomIcon from "./custom-icon";
interface CustomFabProps {
  onPress: () => void;
  icon: ICON_NAMES;
}
export default function CustomFab({
  onPress,
  icon = "plus-filled",
}: CustomFabProps) {
  const insets = useSafeAreaInsets();
  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        { bottom: insets.bottom + 20 },
        pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
      ]}
      onPress={onPress}
    >
      <CustomIcon name={icon} color="#fff" size={32} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    right: 20,
    zIndex: 1000,
    width: 64,
    height: 64,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: lightColors.primary,
    padding: 10,
    borderRadius: 50,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
