import CustomText from "@/src/shared/component/custom-text";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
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

const StudySlide = ({ index, scrollX, currentIndex }: SlideProps) => {
  const isVisible = index === currentIndex;

  // Entry Animation Values
  const cardScale = useSharedValue(0.8);
  const cardOpacity = useSharedValue(0);

  React.useEffect(() => {
    if (isVisible) {
      cardScale.value = withDelay(100, withSpring(1));
      cardOpacity.value = withDelay(100, withTiming(1));
    } else {
      cardScale.value = 0.8;
      cardOpacity.value = 0;
    }
  }, [isVisible]);

  const entryStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cardScale.value }],
    opacity: cardOpacity.value,
  }));

  // Badge Animation - Should be last
  const badgeScale = useSharedValue(0);
  React.useEffect(() => {
    if (isVisible) {
      // Delays: Card(100) -> Items(400, 600, 800) -> Badge(1200)
      badgeScale.value = withDelay(1200, withSpring(1));
    } else {
      badgeScale.value = 0;
    }
  }, [isVisible]);

  // Checkmarks animation logic
  const pulseScale = useSharedValue(1);

  React.useEffect(() => {
    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 1500 }),
        withTiming(1, { duration: 1500 })
      ),
      -1,
      true
    );
  }, []);

  const badgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: badgeScale.value * pulseScale.value }], // Combine with pulse
  }));

  const floatY = useSharedValue(0);
  React.useEffect(() => {
    floatY.value = withRepeat(
      withSequence(
        withTiming(-8, { duration: 2500 }),
        withTiming(0, { duration: 2500 })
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
          entryStyle,
        ]}
      >
        <Animated.View style={styles.studyCard}>
          {/* Header */}
          <Animated.View style={styles.studyHeader}>
            <View style={styles.studyIconBg}>
              <Ionicons name="list" size={20} color="#FF6B6B" />
            </View>
            <Text style={styles.studyTitle}>Quizzes</Text>

            <Animated.View style={[styles.percentBadge, badgeStyle]}>
              <Text style={styles.percentText}>100%</Text>
            </Animated.View>
          </Animated.View>

          {/* List Items */}
          <StudyItem label="History" delay={400} isVisible={isVisible} />
          <StudyItem label="Science" delay={600} isVisible={isVisible} />
          <StudyItem label="Mathematics" delay={800} isVisible={isVisible} />
        </Animated.View>
      </Animated.View>

      <View style={SHARED_STYLES.textContainer}>
        <CustomText style={SHARED_STYLES.title} fontWeightVariant="bold">
          Study
        </CustomText>
        <CustomText style={SHARED_STYLES.subtitle} fontWeightVariant="regular">
          Transform materials into quizzes....
        </CustomText>
      </View>
    </View>
  );
};

const StudyItem = ({
  label,
  delay,
  isVisible,
}: {
  label: string;
  delay: number;
  isVisible: boolean;
}) => {
  const itemOpacity = useSharedValue(0);
  const itemTranslateX = useSharedValue(-20);
  const checkScale = useSharedValue(0);

  React.useEffect(() => {
    if (isVisible) {
      itemOpacity.value = withDelay(delay, withTiming(1));
      itemTranslateX.value = withDelay(delay, withSpring(0));
      checkScale.value = withDelay(delay + 200, withSpring(1));
    } else {
      itemOpacity.value = 0;
      itemTranslateX.value = -20;
      checkScale.value = 0;
    }
  }, [isVisible]);

  const rowStyle = useAnimatedStyle(() => ({
    opacity: itemOpacity.value,
    transform: [{ translateX: itemTranslateX.value }],
  }));

  const checkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
  }));

  return (
    <Animated.View style={[styles.studyRow, rowStyle]}>
      <Text style={styles.studyRowText}>{label}</Text>
      <Animated.View style={[styles.checkCircle, checkStyle]}>
        <Ionicons name="checkmark" size={14} color="white" />
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  studyCard: {
    width: 280,
    backgroundColor: "#FFFFFF",
    borderRadius: 32,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 5,
  },
  studyHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  studyIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.iconBg,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  studyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
    flex: 1,
  },
  percentBadge: {
    width: 70,
    height: 70,
    borderRadius: 100,
    backgroundColor: COLORS.percentBg,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    right: -30,
    top: -40,
  },
  percentText: {
    color: "#34C759", // Green text
    fontWeight: "800",
    fontSize: 18,
  },
  studyRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9F9F9",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    justifyContent: "space-between",
  },
  studyRowText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#CEFAD0", // Light green
    alignItems: "center",
    justifyContent: "center",
  },
});

export default StudySlide;
