import React from "react";
import { Modal, StyleSheet, View } from "react-native";
import LoadingIndicator from "./loading-indicator";
type ModalLoadingProps = {
  visible: boolean;
};
export default function ModalLoading({ visible }: ModalLoadingProps) {
  return (
    <Modal visible={visible} transparent>
      <View style={styles.backdrop}>
        <View style={styles.content}>
          <LoadingIndicator color="white" />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.2)",
  },
  content: {
    width: "100%",
    alignSelf: "center",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
});
