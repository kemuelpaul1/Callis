import { useProfile } from "@/src/features/profile/use-profile";
import LoadingIndicator from "@/src/shared/component/loading-indicator";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const { logoutUser, isLoading } = useProfile();
  return (
    <View>
      <SafeAreaView>
        <Text>ProfileScreen</Text>
        {isLoading && <LoadingIndicator />}
        <Button title="Logout" onPress={logoutUser} disabled={isLoading} />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({});
