import CustomText from "@/src/shared/component/custom-text";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Modal, Pressable, StyleSheet, View } from "react-native";

interface DeleteConfirmationModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
}

export default function DeleteConfirmationModal({
  visible,
  onClose,
  onConfirm,
  isLoading,
}: DeleteConfirmationModalProps) {
  return (
    <Modal visible={visible} transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.container}>
          <View style={styles.iconContainer}>
            <Ionicons name="alert-circle-outline" size={52} color="#FF3B30" />
          </View>
          <CustomText fontWeightVariant="bold" style={styles.title}>
            Delete Collection?
          </CustomText>
          <CustomText style={styles.description}>
            Are you sure you want to delete this collection? This action cannot
            be undone.
          </CustomText>
          <View style={styles.buttonContainer}>
            <Pressable
              style={[styles.button, styles.cancelButton]}
              onPress={onClose}
              disabled={isLoading}
            >
              <CustomText
                style={styles.cancelButtonText}
                fontWeightVariant="medium"
              >
                No
              </CustomText>
            </Pressable>
            <Pressable
              style={[
                styles.button,
                styles.deleteButton,
                isLoading && { opacity: 0.5 },
              ]}
              onPress={onConfirm}
              disabled={isLoading}
            >
              <CustomText
                style={styles.deleteButtonText}
                fontWeightVariant="medium"
              >
                {isLoading ? "Deleting..." : "Yes"}
              </CustomText>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  container: {
    backgroundColor: "white",
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    width: "100%",
    maxWidth: 320,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    marginBottom: 8,
    textAlign: "center",
  },
  description: {
    fontSize: 14,
    color: "#636363",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  button: {
    flex: 1,
    height: 48,
    borderRadius: 24, // Pill shape
    justifyContent: "center",
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "#EFF1F3",
  },
  deleteButton: {
    backgroundColor: "#FFE5E5",
  },
  cancelButtonText: {
    color: "#000",
    fontSize: 16,
  },
  deleteButtonText: {
    color: "#FF3B30",
    fontSize: 16,
  },
});
