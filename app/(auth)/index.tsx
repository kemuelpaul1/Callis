import { COLORS } from "@/src/features/onboarding/constants";
import Slide1_Organize from "@/src/features/onboarding/OrganizeSlide";
import Slide3_Remember from "@/src/features/onboarding/RememberSlide";
import Slide2_Study from "@/src/features/onboarding/StudySlide";
import CustomText from "@/src/shared/component/custom-text";
import { useTheme } from "@/src/theme/useTheme";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Dimensions, Pressable, StyleSheet, View } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

const { width, height } = Dimensions.get("window");

const SLIDES = [
  { id: 1, component: Slide1_Organize },
  { id: 2, component: Slide2_Study },
  { id: 3, component: Slide3_Remember },
];

export default function OnboardingScreen() {
  const { themeStyles } = useTheme();

  const router = useRouter();
  const scrollX = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((event) => {
    scrollX.value = event.contentOffset.x;
  });

  const scrollRef = React.useRef<Animated.FlatList<any>>(null);
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const viewabilityConfig = React.useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const onViewableItemsChanged = React.useCallback(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }, []);

  // Auto-Scroll Logic
  const timerRef = React.useRef<NodeJS.Timeout | null>(null);
  const isDragging = React.useRef(false);

  const stopTimer = React.useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = React.useCallback(() => {
    stopTimer();
    timerRef.current = setInterval(() => {
      if (!isDragging.current) {
        const nextIndex = (currentIndex + 1) % SLIDES.length;
        scrollRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
      }
    }, 4000); // 4 seconds per slide
  }, [currentIndex, stopTimer]);

  React.useEffect(() => {
    if (!isDragging.current) {
      startTimer();
    }
    return stopTimer;
  }, [startTimer, stopTimer]);

  const onScrollBeginDrag = () => {
    isDragging.current = true;
    stopTimer();
  };

  const onScrollEndDrag = () => {
    isDragging.current = false;
    startTimer();
  };

  const onMomentumScrollEnd = () => {
    isDragging.current = false;
    startTimer();
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <Animated.FlatList
        ref={scrollRef}
        data={SLIDES}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={onScroll}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        onScrollBeginDrag={onScrollBeginDrag}
        onScrollEndDrag={onScrollEndDrag}
        onMomentumScrollEnd={onMomentumScrollEnd}
        renderItem={({ item, index }) => {
          const SlideComponent = item.component;
          return (
            <View style={{ width, height: height * 0.5 }}>
              <SlideComponent
                index={index}
                scrollX={scrollX}
                currentIndex={currentIndex}
              />
            </View>
          );
        }}
      />

      {/* Bottom Section */}
      <View style={styles.bottomContainer}>
        {/* Pagination Dots */}
        <View style={styles.paginationContainer}>
          {SLIDES.map((_, i) => {
            const rDotStyle = useAnimatedStyle(() => {
              const opacity = interpolate(
                scrollX.value,
                [(i - 1) * width, i * width, (i + 1) * width],
                [0.3, 1, 0.3],
                Extrapolation.CLAMP
              );
              const scale = interpolate(
                scrollX.value,
                [(i - 1) * width, i * width, (i + 1) * width],
                [0.8, 1.2, 0.8],
                Extrapolation.CLAMP
              );
              return { opacity, transform: [{ scale }] };
            });
            return (
              <Animated.View
                key={i}
                style={[
                  styles.dot,
                  rDotStyle,
                  i === currentIndex && styles.activeDot,
                ]}
              />
            );
          })}
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            themeStyles.buttonContainer,
            pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
          ]}
          onPress={() => router.push("/(auth)/register")}
        >
          <CustomText fontWeightVariant="semi-bold" style={styles.buttonText}>
            Get Started
          </CustomText>
        </Pressable>

        <Pressable
          onPress={() => router.push("/(auth)/login")}
          style={{ marginTop: 20 }}
        >
          <CustomText style={styles.linkText} fontWeightVariant="medium">
            I already have an account
          </CustomText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  // Bottom Area
  bottomContainer: {
    flex: 1,
    paddingHorizontal: 32,
    justifyContent: "flex-start",
    paddingTop: 20,
    alignItems: "center",
  },
  paginationContainer: {
    flexDirection: "row",
    marginBottom: 32,
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#000",
  },
  activeDot: {
    backgroundColor: "#000",
  },
  button: {
    width: "100%",
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    color: COLORS.buttonText,
    fontSize: 16,
    fontWeight: "600",
  },
  linkText: {
    color: "#999",
    fontSize: 14,
  },
});
