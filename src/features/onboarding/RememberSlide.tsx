import CustomText from "@/src/shared/component/custom-text";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { COLORS } from "./constants";
import { SHARED_STYLES } from "./styles";
import { SlideProps } from "./types";

const RememberSlide = ({ index, scrollX, currentIndex }: SlideProps) => {
  const isVisible = index === currentIndex;

  const cardRotateY = useSharedValue(90);
  const cardOpacity = useSharedValue(0);

  React.useEffect(() => {
    if (isVisible) {
      cardRotateY.value = withDelay(200, withSpring(0));
      cardOpacity.value = withDelay(100, withTiming(1));
    } else {
      cardRotateY.value = 90;
      cardOpacity.value = 0;
    }
  }, [isVisible]);

  const entryStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ perspective: 1000 }, { rotateY: `${cardRotateY.value}deg` }],
  }));

  const wobbleRotate = useSharedValue(0);

  React.useEffect(() => {
    wobbleRotate.value = withRepeat(
      withSequence(
        withTiming(5, { duration: 1000 }),
        withTiming(-5, { duration: 1000 })
      ),
      -1,
      true
    );
  }, []);

  const wobbleStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${15 + wobbleRotate.value}deg` }],
  }));

  const floatY = useSharedValue(0);
  React.useEffect(() => {
    floatY.value = withRepeat(
      withSequence(
        withTiming(-10, { duration: 3000 }),
        withTiming(0, { duration: 3000 })
      ),
      -1,
      true
    );
  }, []);

  const floatStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }],
  }));

  return (
    <View style={SHARED_STYLES.slideContainer}>
      <Animated.View
        style={[
          SHARED_STYLES.illustrationContainer,
          { justifyContent: "center", alignItems: "center" },
          floatStyle,
        ]}
      >
        {/* A+ Badge */}
        <Animated.View
          entering={FadeInDown.delay(800).springify().damping(8)}
          style={styles.gradeBadgeWrapper}
        >
          <Animated.View style={[styles.gradeBadge, wobbleStyle]}>
            <Text style={styles.gradeText}>A+</Text>
          </Animated.View>
        </Animated.View>

        {/* Flashcard */}
        <Animated.View style={[styles.flashcard, entryStyle]}>
          <View style={styles.blueIconCircle}>
            <MaterialCommunityIcons name="brain" size={24} color="#4A90E2" />
          </View>
          <Text style={styles.flashcardQuestion}>
            What is the thing that can help you remember?
          </Text>
        </Animated.View>
      </Animated.View>

      <View style={SHARED_STYLES.textContainer}>
        <CustomText style={SHARED_STYLES.title} fontWeightVariant="bold">
          Remember
        </CustomText>
        <CustomText style={SHARED_STYLES.subtitle} fontWeightVariant="regular">
          Retain information longer with flashcards...
        </CustomText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  flashcard: {
    width: 260,
    height: 320,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 32,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.08,
    shadowRadius: 30,
    elevation: 8,
  },
  blueIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.blueCircle,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  flashcardQuestion: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    color: COLORS.text,
    marginBottom: 32,
    lineHeight: 28,
  },
  loadingBar: {
    width: 80,
    height: 6,
    backgroundColor: "#E5F9E7",
    borderRadius: 3,
  },
  gradeBadgeWrapper: {
    position: "absolute",
    top: 0,
    right: 40,
    zIndex: 10,
  },
  gradeBadge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.gradeBadge,
    alignItems: "center",
    justifyContent: "center",
  },
  gradeText: {
    fontSize: 28,
    fontWeight: "900",
    color: "#000",
  },
});

export default RememberSlide;
