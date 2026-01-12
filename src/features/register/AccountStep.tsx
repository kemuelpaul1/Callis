import CustomText from "@/src/shared/component/custom-text";
import { AntDesign } from "@expo/vector-icons";
import React from "react";
import { Control, Controller } from "react-hook-form";
import { RegisterInput } from "./registerSchema";

import ErrorStatus from "@/src/shared/component/ErrorStatus";
import LoadingIndicator from "@/src/shared/component/loading-indicator";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

export default function AccountStep({
  control,
  onContinue,
  isValid,
  themeStyles,
  error,
  setError,
  isLoading,
}: {
  control: Control<RegisterInput>;
  onContinue: () => void;
  isValid: boolean;
  themeStyles: any;
  error: string | null;
  isLoading: boolean;
  setError: (error: string | null) => void;
}) {
  const [visible, setIsVisible] = React.useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    React.useState(false);
  return (
    <View>
      <View style={styles.textContainer}>
        <CustomText
          fontWeightVariant="black"
          style={[styles.title, themeStyles.text]}
        >
          Create Account
        </CustomText>
        <CustomText
          fontWeightVariant="medium"
          style={[styles.subtitle, themeStyles.subtext]}
        >
          Let's get you set up with your account.
        </CustomText>
      </View>
      {error && (
        <ErrorStatus error={error || ""} onClose={() => setError(null)} />
      )}
      <View style={styles.formContainer}>
        <View style={styles.inputGroup}>
          <CustomText fontWeightVariant="medium">Email</CustomText>
          <View style={[styles.inputContainer, themeStyles.inputContainer]}>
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
          <View style={[styles.inputContainer, themeStyles.inputContainer]}>
            <Controller
              control={control}
              name="password"
              render={({ field: { value, onChange } }) => (
                <TextInput
                  placeholder="Enter your password..."
                  placeholderTextColor={themeStyles.placeholder.color}
                  style={[styles.input, themeStyles.text]}
                  secureTextEntry={!visible}
                  value={value}
                  onChangeText={onChange}
                />
              )}
            />
            <Pressable onPress={() => setIsVisible(!visible)}>
              <AntDesign
                name={visible ? "eye" : "eye-invisible"}
                size={24}
                color={themeStyles.text.color}
              />
            </Pressable>
          </View>
        </View>
        <View style={styles.inputGroup}>
          <CustomText fontWeightVariant="medium">Confirm Password</CustomText>
          <View style={[styles.inputContainer, themeStyles.inputContainer]}>
            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { value, onChange } }) => (
                <TextInput
                  placeholder="Confirm your password..."
                  placeholderTextColor={themeStyles.placeholder.color}
                  style={[styles.input, themeStyles.text]}
                  secureTextEntry={!isConfirmPasswordVisible}
                  value={value}
                  onChangeText={onChange}
                />
              )}
            />
            <Pressable
              onPress={() =>
                setIsConfirmPasswordVisible(!isConfirmPasswordVisible)
              }
            >
              <AntDesign
                name={isConfirmPasswordVisible ? "eye" : "eye-invisible"}
                size={24}
                color={themeStyles.text.color}
              />
            </Pressable>
          </View>
          <CustomText style={[styles.helperText, themeStyles.subtext]}>
            Must have at least 6 characters
          </CustomText>
        </View>
      </View>

      <Pressable
        onPress={onContinue}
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
            Continue
          </CustomText>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  textContainer: {
    marginBottom: 32,
    gap: 8,
  },
  title: {
    fontSize: 24,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
  },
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
  helperText: {
    fontSize: 12,
    color: "#666",
  },
});
