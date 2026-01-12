import React, { useEffect } from "react";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

interface CollectionTabsProps {
  tabs: string[];
  activeTab: number;
  onTabPress: (index: number) => void;
}

export const CollectionTabs = ({
  tabs,
  activeTab,
  onTabPress,
}: CollectionTabsProps) => {
  const tabWidth = SCREEN_WIDTH / tabs.length;
  const indicatorWidth = tabWidth * 0.6;
  const indicatorOffset = (tabWidth - indicatorWidth) / 2;

  const translateX = useSharedValue(0);

  useEffect(() => {
    translateX.value = withTiming(activeTab * tabWidth + indicatorOffset, {
      duration: 200,
    });
  }, [activeTab, tabWidth, indicatorOffset]);

  const animatedIndicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={styles.tabContainer}>
      {tabs.map((tab, index) => (
        <TouchableOpacity
          key={tab}
          style={styles.tabButton}
          onPress={() => onTabPress(index)}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === index && styles.activeTabText,
            ]}
          >
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
      {/* Animated Indicator */}
      <Animated.View
        style={[
          styles.activeIndicator,
          { width: indicatorWidth },
          animatedIndicatorStyle,
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
    position: "relative",
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 14,
    justifyContent: "center",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B7280",
  },
  activeTabText: {
    color: "#4F46E5",
  },
  activeIndicator: {
    position: "absolute",
    bottom: 0,
    left: 0,
    height: 2,
    backgroundColor: "#4F46E5",
    borderRadius: 1,
  },
});
