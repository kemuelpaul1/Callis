import { useAuth } from "@/src/providers/AuthProvider";
import { checkEmail, register } from "@/src/services/remote/auth.service";
import { userStorage } from "@/src/services/storage/userStorage";
import { AppError } from "@/src/shared/errors/AppError";
import { mapError } from "@/src/shared/errors/errorMapper";
import { ERROR_MESSAGES } from "@/src/shared/errors/errorMessages";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useRouter } from "expo-router";
import React from "react";
import { RegisterInput } from "./registerSchema";

export const useRegister = () => {
  const { setSession } = useAuth();
  const [isLoading, setIsLoading] = React.useState(false);
  const [isCompleting, setIsCompleting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const router = useRouter();
  const [isModalVisible, setIsModalVisible] = React.useState(false);
  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const bottomSheetRef = React.useRef<BottomSheetModal>(null);

  const handleModalOpen = React.useCallback(() => {
    setIsModalVisible(true);
  }, []);

  const handleModalClose = React.useCallback(() => {
    setIsModalVisible(false);
  }, []);

  // Function
  // Apply use call back to avoid rerender.
  const handlePreviousStep = React.useCallback(() => {
    if (step === 1) return router.back();
    if (step === 2) return setStep(1);
    if (step === 3) return setStep(2);
  }, [step, router]);

  const handleNextStep = React.useCallback(
    async (email?: string) => {
      if (step === 1) {
        try {
          setIsLoading(true);
          setError(null);
          await checkEmail(email || "");
          return setStep(2);
        } catch (error) {
          const e = error as AppError;
          const message = ERROR_MESSAGES[e.code];
          setError(message);
        } finally {
          setIsLoading(false);
        }
      }
      if (step === 2) return setStep(3);
    },
    [step, router]
  );

  const handleCompleted = React.useCallback(async (data: RegisterInput) => {
    try {
      setIsCompleting(true);
      setError(null);
      const authData = await register(data);
      if (!authData.user)
        throw mapError({ code: "AUTH_USER_NOT_FOUND", status: 404 });
      await userStorage.set({
        id: authData.user.id,
        email: authData.user.email || "",
        name: authData.user.user_metadata.name || "",
      });
      // Explicitly set session in context
      setSession(authData.session);
      router.replace("/(tabs)");
    } catch (error) {
      const e = error as AppError;
      const message = ERROR_MESSAGES[e.code];
      setError(message);
    } finally {
      setIsCompleting(false);
    }
  }, []);

  return {
    step,
    error,
    setError,
    setStep,
    handlePreviousStep,
    handleNextStep,
    handleModalOpen,
    handleModalClose,
    handleCompleted,
    isModalVisible,
    bottomSheetRef,
    isLoading,
    isCompleting,
  };
};
