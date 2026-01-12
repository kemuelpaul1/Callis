import { ENV } from "@/src/config/env";
import Content from "@/src/features/login/Content";
import { LoginInput, LoginSchema } from "@/src/features/login/loginSchema";
import { useLogin } from "@/src/features/login/use-login";
import CustomText from "@/src/shared/component/custom-text";
import { useTheme } from "@/src/theme/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import React from "react";
import { useForm } from "react-hook-form";
import { Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
  const { themeStyles } = useTheme();
  const { isLoading, loginUser, handleSubmit } = useLogin();

  const {
    control,
    handleSubmit: handleSubmitForm,
    formState: { isValid },
    setValue,
    trigger,
    getValues,
  } = useForm<LoginInput>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  return (
    <View style={styles.container}>
      <SafeAreaView style={[themeStyles.container, styles.safeArea]}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            {/* Back icon from expo vector */}
            <Ionicons
              name="arrow-back"
              size={24}
              color={themeStyles.text.color}
            />
          </Pressable>
        </View>
        <View style={styles.textContainer}>
          <CustomText
            style={[styles.title, themeStyles.text]}
            fontWeightVariant="black"
          >
            Login to your account.
          </CustomText>
          <CustomText style={[styles.subtitle, themeStyles.subtext]}>
            Please enter the email and password associated with your{" "}
            {ENV.APP_NAME} account.
          </CustomText>
        </View>
        <Content
          themeStyles={themeStyles}
          control={control}
          isLoading={isLoading}
          onSubmit={handleSubmitForm(handleSubmit)}
          isValid={isValid}
        />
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    position: "relative",
    marginTop: 20,
    marginBottom: 32,
    zIndex: 10,
  },
  textContainer: {
    marginBottom: 32,
    gap: 8,
  },
  title: {
    fontSize: 24,
  },
  subtitle: {
    fontSize: 16,
  },
});
