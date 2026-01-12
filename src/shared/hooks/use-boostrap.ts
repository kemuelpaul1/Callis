import { ENV } from "@/src/config/env";
import { db } from "@/src/db";
import migrations from "@/src/db/migrations/migrations";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  Inter_900Black,
  useFonts,
} from "@expo-google-fonts/inter";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { useDrizzleStudio } from "expo-drizzle-studio-plugin";
import React from "react";

/**
 * @description Hook to manage the application's initialization state, ensuring fonts and other resources are loaded.
 * @returns {boolean} True if the application is ready, false otherwise.
 */
export const useBootstrap = () => {
  const [isReady, setIsReady] = React.useState<boolean>(false);
  const fontsLoaded = useFontsBootstrap();
  const dbLoaded = useLocalDatabaseBootstrap();

  React.useEffect(() => {
    if (fontsLoaded) {
      setIsReady(true);
    }
  }, [fontsLoaded]);

  return isReady;
};

/**
 * @description Hook to load application fonts.
 * @returns {boolean} True if the fonts are loaded, false otherwise.
 */
export const useFontsBootstrap = () => {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
    Inter_900Black,
  });
  return fontsLoaded;
};

export async function useLocalDatabaseBootstrap() {
  const { success, error } = useMigrations(db, migrations);

  if (ENV.APP_ENV === "development") useDrizzleStudio(db.$client);
  return { success, error };
}
