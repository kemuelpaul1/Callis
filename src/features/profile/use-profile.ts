import { useAuth } from "@/src/providers/AuthProvider";
import { logout } from "@/src/services/remote/auth.service";
import { userStorage } from "@/src/services/storage/userStorage";
import { router } from "expo-router";
import React from "react";

export const useProfile = () => {
  const [isLoading, setIsLoading] = React.useState(false);
  const { setSession } = useAuth();

  const logoutUser = async () => {
    try {
      setIsLoading(true);
      await logout();
      await userStorage.clear();
      setSession(null);
      router.replace("/(auth)");
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    logoutUser,
    isLoading,
  };
};
