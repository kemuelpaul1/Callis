import { useAuth } from "@/src/providers/AuthProvider";
import { login } from "@/src/services/remote/auth.service";
import { userStorage } from "@/src/services/storage/userStorage";
import { mapError } from "@/src/shared/errors/errorMapper";
import { router } from "expo-router";
import React from "react";
import { LoginInput } from "./loginSchema";

export const useLogin = () => {
  const [isLoading, setIsLoading] = React.useState(false);
  const { setSession } = useAuth();

  const loginUser = async (data: LoginInput) => {
    try {
      setIsLoading(true);
      const authData = await login(data);
      if (!authData.user)
        throw mapError({ code: "AUTH_USER_NOT_FOUND", status: 404 });

      // Update local storage
      await userStorage.set({
        id: authData.user.id,
        email: authData.user.email || "",
        name: authData.user.user_metadata.name || "",
      });

      // Update context immediately to unlock UI
      setSession(authData.session);

      router.replace("/(tabs)");
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };
  const handleSubmit = (data: LoginInput) => {
    loginUser(data);
  };

  return {
    loginUser,
    isLoading,
    handleSubmit,
  };
};
