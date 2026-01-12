import CustomText from "@/src/shared/component/custom-text";
import { Entypo } from "@expo/vector-icons";
import React from "react";
import { Control, Controller, useWatch } from "react-hook-form";
import { Image, Pressable, StyleSheet, TextInput, View } from "react-native";
import { RegisterInput } from "./registerSchema";

type ProfileStepProps = {
  onContinue: () => void;
  control: Control<RegisterInput>;
  isValid: boolean;
  themeStyles: any;
  onImagePicker: () => void;
};
export default function ProfileStep({
  onContinue,
  control,
  isValid,
  themeStyles,
  onImagePicker,
}: ProfileStepProps) {
  const profileUrl = useWatch({
    control,
    name: "profileUrl",
  });
  return (
    <View>
      <View style={styles.textContainer}>
        <CustomText
          fontWeightVariant="black"
          style={[styles.title, themeStyles.text]}
        >
          Your Profile
        </CustomText>
        <CustomText
          fontWeightVariant="medium"
          style={[styles.subtitle, themeStyles.subtext]}
        >
          How should we call you?
        </CustomText>
      </View>
      <View style={styles.formContainer}>
        {profileUrl ? (
          <Pressable onPress={onImagePicker}>
            <Image
              source={{ uri: profileUrl }}
              style={styles.cameraContainer}
            />
          </Pressable>
        ) : (
          <Pressable
            style={[styles.cameraContainer, themeStyles.inputContainer]}
            onPress={onImagePicker}
          >
            <Entypo name="camera" size={36} color="#777777ff" />
          </Pressable>
        )}

        <View style={styles.inputGroup}>
          <CustomText fontWeightVariant="medium">Name</CustomText>
          <View style={[styles.inputContainer, themeStyles.inputContainer]}>
            <Controller
              control={control}
              name="name"
              render={({ field: { value, onChange } }) => (
                <TextInput
                  placeholder="Enter your name..."
                  placeholderTextColor={themeStyles.placeholder.color}
                  style={[styles.input, themeStyles.text]}
                  value={value}
                  onChangeText={onChange}
                />
              )}
            />
          </View>
        </View>
      </View>

      <Pressable
        onPress={onContinue}
        disabled={!isValid}
        style={[styles.button, themeStyles.buttonContainer]}
      >
        <CustomText
          fontWeightVariant="medium"
          style={[styles.buttonText, themeStyles.buttonPrimaryText]}
        >
          Continue
        </CustomText>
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
    alignItems: "center",
    width: "100%",
  },
  cameraContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 0.5,
    borderColor: "#ccc",
    marginBottom: 36,
  },
  inputGroup: {
    gap: 8,
    marginBottom: 16,
    width: "100%",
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
});
