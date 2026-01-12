import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Index: onboarding */}
      <Stack.Screen name="index" />
      {/* Login */}
      <Stack.Screen
        name="login"
        options={{
          presentation: "pageSheet",
        }}
      />
      {/* Register */}
      <Stack.Screen
        name="register"
        options={{
          presentation: "pageSheet",
        }}
      />

      <Stack.Screen
        name="forgot-password"
        options={{
          presentation: "pageSheet",
        }}
      />
    </Stack>
  );
}
