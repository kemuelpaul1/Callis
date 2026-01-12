import CustomText from "@/src/shared/component/custom-text";
import React from "react";
import { Control, UseFormSetValue, useWatch } from "react-hook-form";
import { Pressable, StyleSheet, View } from "react-native";
import { ROLES } from "./constants";
import { RegisterInput } from "./registerSchema";
type RoleSelectionProps = {
  onContinue: () => void;
  control: Control<RegisterInput>;
  isValid: boolean;
  themeStyles: any;
  setValue: UseFormSetValue<RegisterInput>;
};
export default function RoleSelection({
  onContinue,
  control,
  isValid,
  themeStyles,
  setValue,
}: RoleSelectionProps) {
  const selectedRole = useWatch({
    control,
    name: "role",
  });
  return (
    <View>
      <View style={styles.textContainer}>
        <CustomText
          fontWeightVariant="bold"
          style={[styles.title, themeStyles.text]}
        >
          Tell us a bit about yourself
        </CustomText>
      </View>
      <View style={styles.rolesContainer}>
        {ROLES.map((role) => (
          <Pressable
            key={role.id}
            style={[
              styles.roleItem,
              role.id === selectedRole && styles.roleItemSelected,
            ]}
            onPress={() => {
              setValue("role", role.id, { shouldValidate: true });
            }}
          >
            <CustomText
              fontWeightVariant="bold"
              style={[styles.roleItemTitleText, themeStyles.text]}
            >
              {role.name}
            </CustomText>
            <CustomText
              fontWeightVariant="medium"
              style={[styles.roleItemDescriptionText, themeStyles.text]}
            >
              {role.description}
            </CustomText>
          </Pressable>
        ))}
      </View>

      <Pressable
        onPress={onContinue}
        disabled={!isValid}
        style={[
          styles.button,
          themeStyles.buttonContainer,
          { opacity: isValid ? 1 : 0.5 },
        ]}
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
  rolesContainer: {
    gap: 16,
    marginBottom: 24,
  },
  roleItem: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    gap: 8,
  },

  roleItemSelected: {
    borderColor: "#313131ff",
    borderWidth: 2,
  },
  roleItemTitleText: {
    fontSize: 18,
  },
  roleItemDescriptionText: {
    fontSize: 16,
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
