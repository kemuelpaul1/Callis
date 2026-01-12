import CustomText from "@/src/shared/component/custom-text";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect } from "react";
import { Modal, Pressable, StyleSheet, View } from "react-native";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type CollectionItemSheetProps = {
  visible: boolean;
  onClose: () => void;
  onFavorite: () => void;
  onEdit: () => void;
  onDelete: () => void;
  collectionName?: string;
  themeStyles: any;
  isFavorite?: boolean;
};

export default function CollectionItemSheet({
  visible,
  onClose,
  onFavorite,
  onEdit,
  onDelete,
  themeStyles,
  isFavorite,
}: CollectionItemSheetProps) {
  const insets = useSafeAreaInsets();
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(100);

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
        >
          <View style={[styles.content, themeStyles.bottomSheet]}>
            <Pressable
              style={styles.option}
              onPress={() => {
                handleClose();
                onFavorite();
              }}
            >
              <Ionicons
                name={isFavorite ? "heart" : "heart-outline"}
                size={24}
                color={isFavorite ? "#FF3B30" : themeStyles.secondaryIcon.color}
              />
              <CustomText
                style={[styles.optionText, themeStyles.text]}
                fontWeightVariant="medium"
              >
                {isFavorite ? "Remove from favourites" : "Add to favourites"}
              </CustomText>
            </Pressable>
            <Pressable
              style={styles.option}
              onPress={() => {
                handleClose();
                onEdit();
              }}
            >
              <Ionicons
                name="create-outline"
                size={24}
                color={themeStyles.secondaryIcon.color}
              />
              <CustomText
                style={[styles.optionText, themeStyles.text]}
                fontWeightVariant="medium"
              >
                Edit collection
              </CustomText>
            </Pressable>
            <Pressable
              style={styles.option}
              onPress={() => {
                handleClose();
                onDelete();
              }}
            >
              <Ionicons name="trash-outline" size={24} color="#FF3B30" />
              <CustomText
                style={[styles.optionText, { color: "#FF3B30" }]}
                fontWeightVariant="medium"
              >
                Trash
              </CustomText>
            </Pressable>
          </View>
          <Pressable
            onPress={handleClose}
            style={[styles.footer, themeStyles.bottomSheet]}
          >
            <CustomText
              style={[styles.footerText, themeStyles.text]}
              fontWeightVariant="bold"
            >
              Cancel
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
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  contentContainer: {
    width: "100%",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  content: {
    width: "90%",
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "white",
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
  },
  optionText: {
    fontSize: 17,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#ccc",
    marginLeft: 16,
  },
  footer: {
    width: "90%",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    backgroundColor: "white",
  },
  footerText: {
    fontSize: 17,
    color: "#007AFF",
  },
});
