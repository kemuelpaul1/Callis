import CustomText from "@/src/shared/component/custom-text";
import { useCameraCapture } from "@/src/shared/hooks/use-camera-capture";
import { useImagePicker } from "@/src/shared/hooks/use-image-picker";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect } from "react";
import { Control, UseFormSetValue, useWatch } from "react-hook-form";
import { Modal, Pressable, StyleSheet, View } from "react-native";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { RegisterInput } from "./registerSchema";
type ImageOptionsBottomSheetProps = {
  onClose: () => void;
  visible: boolean;
  themeStyles: any;
  setValue: UseFormSetValue<RegisterInput>;
  control: Control<RegisterInput>;
};

export default function ImageOptionsBottomSheet({
  onClose,
  visible,
  themeStyles,
  setValue,
  control,
}: ImageOptionsBottomSheetProps) {
  const insets = useSafeAreaInsets();
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(100); // Start off-screen (smaller value is enough since it's bottom sheet)
  const imagePicker = useImagePicker();
  const cameraCapture = useCameraCapture();
  const profileUrl = useWatch({
    control,
    name: "profileUrl",
  });
  useEffect(() => {
    if (visible) {
      opacity.value = withTiming(1, { duration: 150 });
      translateY.value = withTiming(0, { duration: 150 });
    }
  }, [visible]);

  const handleClose = () => {
    opacity.value = withTiming(0, { duration: 150 });
    translateY.value = withTiming(300, { duration: 200 }, (finished) => {
      if (finished) {
        runOnJS(onClose)();
      }
    });
  };

  const onSelectLibrary = async () => {
    const uri = await imagePicker.pickImage();
    if (uri) setValue("profileUrl", uri);
    handleClose();
  };

  const onSelectCamera = async () => {
    const uri = await cameraCapture.takePhoto();
    if (uri) setValue("profileUrl", uri);
    handleClose();
  };

  const backdropStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });

  const contentStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  return (
    <Modal
      visible={visible}
      style={{ flex: 1 }}
      transparent
      onRequestClose={handleClose}
    >
      <Animated.View style={[styles.backdrop, backdropStyle]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={handleClose} />
        <Animated.View
          style={[
            styles.contentContainer,
            { marginBottom: insets.bottom + 10 },
            contentStyle,
          ]}
          onStartShouldSetResponder={() => true}
        >
          <View style={[styles.content, themeStyles.bottomSheet]}>
            <Pressable style={styles.option} onPress={onSelectLibrary}>
              <Ionicons
                name="image-outline"
                size={28}
                color={themeStyles.secondaryIcon.color}
              />
              <CustomText
                style={[styles.optionText, themeStyles.text]}
                fontWeightVariant="medium"
              >
                Select from library
              </CustomText>
            </Pressable>
            <Pressable style={styles.option} onPress={onSelectCamera}>
              <Ionicons
                name="camera-outline"
                size={28}
                color={themeStyles.secondaryIcon.color}
              />
              <CustomText
                style={[styles.optionText, themeStyles.text]}
                fontWeightVariant="medium"
              >
                Take a photo
              </CustomText>
            </Pressable>
          </View>
          <Pressable
            onPress={handleClose}
            style={[styles.footer, themeStyles.bottomSheet]}
          >
            <CustomText
              style={[styles.footerText, themeStyles.text]}
              fontWeightVariant="medium"
            >
              CANCEL
            </CustomText>
          </Pressable>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.2)",
  },
  contentContainer: {
    width: "100%",
    alignSelf: "center",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  content: {
    gap: 20,
    width: "90%",
    alignSelf: "center",
    borderRadius: 8,
    padding: 20,
    alignItems: "center",
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    justifyContent: "flex-start",
    gap: 12,
  },
  optionText: {
    fontSize: 18,
  },
  footer: {
    width: "90%",
    alignSelf: "center",
    backgroundColor: "white",
    borderRadius: 8,
    padding: 20,
    alignItems: "center",
  },
  footerText: {
    color: "#5e5e5eff",
    fontSize: 16,
  },
});
