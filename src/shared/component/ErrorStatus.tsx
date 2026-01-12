import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import CustomText from "./custom-text";

type ErrorStatusProps = {
  error: string;
  onClose: () => void;
};
export default function ErrorStatus({ error, onClose }: ErrorStatusProps) {
  return (
    <View style={styles.container}>
      <CustomText style={styles.text}>{error}</CustomText>
      <Pressable onPress={onClose}>
        <Ionicons name="close" size={24} color="#ff0000" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#edebebff",
    borderColor: "#ff0000",
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  text: {
    color: "#ff0000",
    fontSize: 14,
    fontWeight: "bold",
  },
});
