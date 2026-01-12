import AccountStep from "@/src/features/register/AccountStep";
import ProfileStep from "@/src/features/register/ProfileStep";
import RoleSelection from "@/src/features/register/RoleSelection";

import {
  RegisterInput,
  RegisterStep1Schema,
  RegisterStep2Schema,
  RegisterStep3Schema,
} from "@/src/features/register/registerSchema";
import StepsIndicator from "@/src/features/register/StepsIndicator";
import { useRegister } from "@/src/features/register/use-register";
import { useTheme } from "@/src/theme/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import Animated, {
  FadeInLeft,
  FadeInRight,
  FadeOut,
} from "react-native-reanimated";

import ImageOptionsBottomSheet from "@/src/features/register/ImageOptionsBottomSheet";
import ModalLoading from "@/src/shared/component/modal-loading";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RegisterScreen() {
  const {
    isModalVisible,
    handleModalOpen,
    handleModalClose,
    step,
    setStep,
    handlePreviousStep,
    handleNextStep,
    error,
    setError,
    bottomSheetRef,
    isCompleting,
    isLoading,
    handleCompleted,
  } = useRegister();
  const currentSchema =
    step === 1
      ? RegisterStep1Schema
      : step === 2
      ? RegisterStep2Schema
      : RegisterStep3Schema;

  const currentSchemaRef = React.useRef(currentSchema);

  React.useEffect(() => {
    currentSchemaRef.current = currentSchema;
  }, [currentSchema]);

  const {
    control,
    handleSubmit,
    formState: { isValid },
    setValue,
    trigger,
    getValues,
  } = useForm<RegisterInput>({
    resolver: async (data, context, options) => {
      const resolver = zodResolver(currentSchemaRef.current);
      return (await resolver(data, context, options as any)) as any;
    },
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      profileUrl: "",
      name: "",
      role: "",
    },
  });
  const { themeStyles } = useTheme();

  React.useEffect(() => {
    trigger();
  }, [step, trigger]);

  // Track previous step to determine animation direction
  const prevStepRef = React.useRef(step);
  const direction = step > prevStepRef.current ? "next" : "back";

  React.useEffect(() => {
    prevStepRef.current = step;
  }, [step]);

  const enteringAnimation =
    direction === "next" ? FadeInRight.duration(300) : FadeInLeft.duration(300);

  const exitingAnimation = FadeOut.duration(300);

  const onNextStep = async (data: RegisterInput) => {
    await handleNextStep(data.email);
  };

  const onCompleted = async (data: RegisterInput) => {
    const formData = getValues();
    await handleCompleted(formData);
  };

  return (
    <BottomSheetModalProvider>
      <View style={styles.container}>
        <SafeAreaView style={[themeStyles.container, styles.safeArea]}>
          <View style={styles.header}>
            <Pressable onPress={handlePreviousStep}>
              {/* Back icon from expo vector */}
              <Ionicons
                name="arrow-back"
                size={24}
                color={themeStyles.text.color}
              />
            </Pressable>
            <StepsIndicator
              totalSteps={3}
              currentStep={step}
              themeStyles={themeStyles}
            />
          </View>

          <View style={styles.contentContainer}>
            {step === 1 && (
              <Animated.View
                entering={enteringAnimation}
                exiting={exitingAnimation}
                style={styles.stepWrapper}
              >
                <AccountStep
                  onContinue={handleSubmit(onNextStep)}
                  themeStyles={themeStyles}
                  control={control}
                  isValid={isValid}
                  error={error}
                  setError={setError}
                  isLoading={isLoading}
                />
              </Animated.View>
            )}
            {step === 2 && (
              <Animated.View
                entering={enteringAnimation}
                exiting={exitingAnimation}
                style={styles.stepWrapper}
              >
                <ProfileStep
                  onContinue={handleNextStep}
                  onImagePicker={handleModalOpen}
                  control={control}
                  isValid={isValid}
                  themeStyles={themeStyles}
                />
              </Animated.View>
            )}
            {step === 3 && (
              <Animated.View
                entering={enteringAnimation}
                exiting={exitingAnimation}
                style={styles.stepWrapper}
              >
                <RoleSelection
                  onContinue={handleSubmit(onCompleted)}
                  control={control}
                  isValid={isValid}
                  setValue={setValue}
                  themeStyles={themeStyles}
                />
              </Animated.View>
            )}
          </View>
        </SafeAreaView>
      </View>
      <ImageOptionsBottomSheet
        visible={isModalVisible}
        onClose={handleModalClose}
        setValue={setValue}
        control={control}
        themeStyles={themeStyles}
      />
      <ModalLoading visible={isCompleting} />
    </BottomSheetModalProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    position: "relative",
    marginTop: 20,
    marginBottom: 32,
    zIndex: 10,
  },
  contentContainer: {
    flex: 1,
    position: "relative",
  },
  stepWrapper: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
});
