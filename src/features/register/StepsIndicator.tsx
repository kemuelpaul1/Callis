import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

interface StepsIndicatorProps {
  totalSteps: number;
  currentStep: number;
  themeStyles: any;
}

const StepDot = ({
  isActive,
  themeStyles,
}: {
  isActive: boolean;
  themeStyles: any;
}) => {
  const width = useSharedValue(isActive ? 20 : 8);
  const colorProgress = useSharedValue(isActive ? 1 : 0);

  useEffect(() => {
    width.value = withTiming(isActive ? 20 : 8, { duration: 300 });
    colorProgress.value = withTiming(isActive ? 1 : 0, { duration: 300 });
  }, [isActive]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: width.value,
      backgroundColor: interpolateColor(
        colorProgress.value,
        [0, 1],
        ["#ccc", themeStyles.secondaryIcon.color]
      ),
    };
  });

  return <Animated.View style={[styles.stepDot, animatedStyle]} />;
};

export default function StepsIndicator({
  totalSteps,
  currentStep,
  themeStyles,
}: StepsIndicatorProps) {
  return (
    <View style={styles.stepIndicatorContainer}>
      {Array.from({ length: totalSteps }).map((_, i) => (
        <StepDot
          key={i}
          isActive={currentStep === i + 1}
          themeStyles={themeStyles}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  stepIndicatorContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    margin: "auto",
  },
  stepDot: {
    height: 8,
    borderRadius: 4,
  },
});
