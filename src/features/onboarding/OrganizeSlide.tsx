import CustomText from "@/src/shared/component/custom-text";
import React from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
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

const { width } = Dimensions.get("window");

const OrganizeSlide = ({ index, scrollX, currentIndex }: SlideProps) => {
  // Unified Card Style
  const getCardStyle = (
    cardIndex: number, // 0 = Front, 1 = Middle, 2 = Back
    reverseIndex: number,
    baseRotation: number,
    entryY: SharedValue<number>,
    entryOpacity: SharedValue<number>
  ) => {
    return useAnimatedStyle(() => {
      // Parallax input range
      const inputRange = [
        (index - 1) * width,
        index * width,
        (index + 1) * width,
      ];

      // Parallax Y - slightly moves cards apart when scrolling
      const parallaxY = interpolate(
        scrollX.value,
        inputRange,
        [50 * (cardIndex + 1), 0, 0],
        Extrapolation.CLAMP
      );

      // Scale - slight shrink when scrolling away
      const scale = interpolate(
        scrollX.value,
        inputRange,
        [0.8, 1, 0.8],
        Extrapolation.CLAMP
      );

      return {
        opacity: entryOpacity.value,
        zIndex: reverseIndex,
        transform: [
          { translateY: parallaxY + entryY.value },
          { scale },
          { rotate: `${baseRotation}deg` },
        ],
      };
    });
  };

  const isVisible = index === currentIndex;

  // Staggered Card Values
  // 1 = Back (Pink), 2 = Middle (Blue), 3 = Front (Yellow)
  const card1Y = useSharedValue(100);
  const card1Opacity = useSharedValue(0);

  const card2Y = useSharedValue(100);
  const card2Opacity = useSharedValue(0);

  const card3Y = useSharedValue(100);
  const card3Opacity = useSharedValue(0);

  React.useEffect(() => {
    if (isVisible) {
      // Card 1 (Back) - First
      card1Y.value = withDelay(0, withSpring(0));
      card1Opacity.value = withDelay(0, withTiming(1));

      // Card 2 (Middle) - Second
      card2Y.value = withDelay(200, withSpring(0));
      card2Opacity.value = withDelay(200, withTiming(1));

      // Card 3 (Front) - Last
      card3Y.value = withDelay(400, withSpring(0));
      card3Opacity.value = withDelay(400, withTiming(1));
    } else {
      card1Y.value = 100;
      card1Opacity.value = 0;
      card2Y.value = 100;
      card2Opacity.value = 0;
      card3Y.value = 100;
      card3Opacity.value = 0;
    }
  }, [isVisible]);

  const floatY = useSharedValue(0);

  React.useEffect(() => {
    floatY.value = withRepeat(
      withSequence(
        withTiming(-10, { duration: 2000 }),
        withTiming(0, { duration: 2000 })
      ),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: floatY.value }],
    };
  });

  return (
    <View style={[SHARED_STYLES.slideContainer]}>
      <Animated.View
        style={[SHARED_STYLES.illustrationContainer, animatedStyle]}
      >
        {/* Pink Card (Back) */}
        <Animated.View
          style={[
            styles.organizeCard,
            {
              backgroundColor: COLORS.cardPink,
              top: 20,
              justifyContent: "flex-end",
              padding: 24,
            },
            getCardStyle(2, 1, -6, card1Y, card1Opacity),
          ]}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
              color: COLORS.text,
              marginBottom: 4,
            }}
          >
            Spring Collection
          </Text>
          <Text style={{ fontSize: 14, color: "#888" }}>
            Last edited 5d ago
          </Text>
        </Animated.View>
        {/* Blue Card (Middle) */}
        <Animated.View
          style={[
            styles.organizeCard,
            {
              backgroundColor: COLORS.cardBlue,
              top: 40,
              justifyContent: "flex-end",
              padding: 24,
            },
            getCardStyle(1, 2, -3, card2Y, card2Opacity),
          ]}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
              color: COLORS.text,
              marginBottom: 4,
            }}
          >
            Meeting Notes
          </Text>
          <Text style={{ fontSize: 14, color: "#888" }}>
            Last edited 1d ago
          </Text>
        </Animated.View>
        {/* Yellow Card (Front) */}
        <Animated.View
          style={[
            styles.organizeCard,
            {
              backgroundColor: COLORS.cardYellow,
              top: 60,
              height: 220,
              justifyContent: "flex-end",
              padding: 24,
              paddingBottom: 32,
            },
            getCardStyle(0, 3, 0, card3Y, card3Opacity),
          ]}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
              color: COLORS.text,
              marginBottom: 4,
            }}
          >
            Project Notes
          </Text>
          <Text style={{ fontSize: 14, color: "#888" }}>
            Last edited 2m ago
          </Text>
        </Animated.View>
      </Animated.View>

      <View style={SHARED_STYLES.textContainer}>
        <CustomText style={SHARED_STYLES.title} fontWeightVariant="bold">
          Organize
        </CustomText>
        <CustomText style={SHARED_STYLES.subtitle} fontWeightVariant="regular">
          Your collections, notes, and ideas....
        </CustomText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  organizeCard: {
    width: 260,
    height: 180,
    borderRadius: 24,
    position: "absolute",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 5,
  },
});

export default OrganizeSlide;
