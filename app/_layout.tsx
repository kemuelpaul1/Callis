import { AuthProvider } from "@/src/providers/AuthProvider";
import { SyncProvider } from "@/src/providers/SyncProvider";
import { useBootstrap } from "@/src/shared/hooks/use-boostrap";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
export const queryClient = new QueryClient();
export default function RootLayout() {
  const isReady = useBootstrap();

  if (!isReady) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KeyboardProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <SyncProvider>
              <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="index" />
                <Stack.Screen name="(auth)" />
                <Stack.Screen name="(tabs)" />
                <Stack.Screen
                  name="general/create-collection"
                  options={{
                    presentation: "modal",
                  }}
                />

                <Stack.Screen name="general/collection" />
                <Stack.Screen
                  name="general/create-quiz"
                  options={{
                    presentation: "modal",
                  }}
                />
                <Stack.Screen
                  name="general/quiz"
                  options={{
                    presentation: "fullScreenModal",
                  }}
                />
                <Stack.Screen
                  name="general/quiz-attempts"
                  options={{
                    presentation: "modal",
                  }}
                />
                <Stack.Screen
                  name="general/create-question"
                  options={{
                    presentation: "fullScreenModal",
                  }}
                />
                <Stack.Screen
                  name="general/start-quiz"
                  options={{
                    presentation: "fullScreenModal",
                  }}
                />
              </Stack>
            </SyncProvider>
          </AuthProvider>
        </QueryClientProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}
