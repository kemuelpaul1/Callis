import CustomText from "@/src/shared/component/custom-text";
import LoadingIndicator from "@/src/shared/component/loading-indicator";
import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Control, Controller } from "react-hook-form";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { LoginInput } from "./loginSchema";

type ContentProps = {
  control: Control<LoginInput>;
  themeStyles: any;
  isLoading: boolean;
  onSubmit: () => void;
  isValid: boolean;
};
export default function Content({
  control,
  themeStyles,
  isLoading,
  onSubmit,
  isValid,
}: ContentProps) {
  const [isPasswordVisible, setIsPasswordVisible] = React.useState(false);
  return (
    <View style={styles.formContainer}>
      <View style={styles.inputGroup}>
        <CustomText fontWeightVariant="medium">Email</CustomText>
        <View style={[styles.inputContainer, themeStyles.input]}>
          <Controller
            control={control}
            name="email"
            render={({ field: { value, onChange } }) => (
              <TextInput
                placeholder="Enter your email..."
                placeholderTextColor={themeStyles.placeholder.color}
                style={[styles.input, themeStyles.text]}
                value={value}
                onChangeText={onChange}
              />
            )}
          />
        </View>
      </View>
      <View style={styles.inputGroup}>
        <CustomText fontWeightVariant="medium">Password</CustomText>
        <View style={[styles.inputContainer, themeStyles.input]}>
          <Controller
            control={control}
            name="password"
            render={({ field: { value, onChange } }) => (
              <TextInput
                placeholder="Enter your password..."
                placeholderTextColor={themeStyles.placeholder.color}
                style={[styles.input, themeStyles.text]}
                secureTextEntry={!isPasswordVisible}
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          <Pressable onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
            <AntDesign
              name={isPasswordVisible ? "eye" : "eye-invisible"}
              size={24}
              color={themeStyles.text.color}
            />
          </Pressable>
        </View>
      </View>

      <Pressable
        style={styles.forgotPasswordContainer}
        onPress={() => router.push("/(auth)/forgot-password")}
      >
        <CustomText style={styles.forgotPasswordText}>
          Forgot Password?
        </CustomText>
      </Pressable>
      <Pressable
        onPress={onSubmit}
        disabled={!isValid || isLoading}
        style={[styles.button, themeStyles.buttonContainer]}
      >
        {isLoading ? (
          <LoadingIndicator size={24} color="#FFF" />
        ) : (
          <CustomText
            fontWeightVariant="medium"
            style={[styles.buttonText, themeStyles.buttonPrimaryText]}
          >
            Login
          </CustomText>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  formContainer: {
    marginBottom: 32,
  },
  inputGroup: {
    gap: 8,
    marginBottom: 16,
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 8,
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    height: "100%",
    fontSize: 16,
    paddingHorizontal: 4,
    paddingRight: 12,
    fontFamily: "Inter_400Regular",
  },
  forgotPasswordContainer: {
    alignItems: "flex-end",
    marginBottom: 26,
  },
  forgotPasswordText: {
    color: "#2776ffff",
    fontSize: 16,
    fontFamily: "Inter_400Regular",
  },
  button: {
    padding: 16,
    minHeight: 56,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
});
