import { useAuth } from "@/src/providers/AuthProvider";
import { Redirect } from "expo-router";

export default function Index() {
  const { session } = useAuth();

  if (!session) {
    return <Redirect href="/(auth)" />;
  }

  return <Redirect href="/(tabs)" />;
}
