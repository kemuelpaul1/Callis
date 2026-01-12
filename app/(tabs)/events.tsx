import { useTheme } from "@/src/theme/useTheme";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EventsScreen() {
  const { themeStyles } = useTheme();
  return (
    <View style={styles.container}>
      <SafeAreaView style={[styles.safeArea, themeStyles.container]}>
        <Text>EventScreen</Text>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
});
