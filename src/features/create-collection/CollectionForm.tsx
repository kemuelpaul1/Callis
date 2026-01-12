import { USER_BACKGROUND_COLORS } from "@/src/constants/colors";
import { ICON_NAMES } from "@/src/constants/icons";
import CustomIcon from "@/src/shared/component/custom-icon";
import CustomText from "@/src/shared/component/custom-text";
import React from "react";
import { Control, Controller } from "react-hook-form";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { CreateCollectionInput } from "./createCollectionSchema";

type CollectionFormProps = {
  control: Control<CreateCollectionInput>;
  onOpenIconPicker: () => void;
};

export default function CollectionForm({
  control,
  onOpenIconPicker,
}: CollectionFormProps) {
  return (
    <View style={styles.formContainer}>
      {/* Background Color Picker */}
      <View style={styles.formGroup}>
        <CustomText fontWeightVariant="medium" style={styles.label}>
          BACKGROUND COLOR
        </CustomText>
        <Controller
          control={control}
          name="backgroundColor"
          render={({ field: { onChange, value } }) => (
            <ScrollView
              horizontal
              style={styles.backgroundColorPickerContainer}
              showsHorizontalScrollIndicator={false}
            >
              <Pressable
                onPress={() => onChange(undefined)}
                style={[
                  styles.backgroundColorPicker,
                  styles.noColorPicker,
                  !value && styles.selectedColor,
                ]}
              >
                <View style={styles.diagonalLine} />
              </Pressable>
              {USER_BACKGROUND_COLORS.map((color, index) => (
                <Pressable
                  key={index}
                  onPress={() => onChange(color)}
                  style={[
                    styles.backgroundColorPicker,
                    { backgroundColor: color },
                    value === color && styles.selectedColor,
                  ]}
                />
              ))}
            </ScrollView>
          )}
        />
      </View>

      {/* Name Input */}
      <View style={styles.formGroup}>
        <CustomText fontWeightVariant="medium" style={styles.label}>
          NAME
        </CustomText>
        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, value, onBlur } }) => (
            <>
              <View style={styles.inputContainer}>
                <TextInput
                  placeholder="Title"
                  style={styles.input}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  maxLength={50}
                />
              </View>
              <View style={styles.charCountContainer}>
                <CustomText style={styles.charCount}>
                  {value ? value.length : 0}/50 char
                </CustomText>
              </View>
            </>
          )}
        />
      </View>

      {/* Description Input */}
      <View style={styles.formGroup}>
        <CustomText fontWeightVariant="medium" style={styles.label}>
          DESCRIPTION
        </CustomText>
        <Controller
          control={control}
          name="description"
          render={({ field: { onChange, value, onBlur } }) => (
            <>
              <View style={styles.inputContainer}>
                <TextInput
                  placeholder="Description"
                  style={[styles.input, styles.descriptionInput]}
                  multiline={true}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  maxLength={150}
                />
              </View>
              <View style={styles.charCountContainer}>
                <CustomText style={styles.charCount}>
                  {value ? value.length : 0}/150 char
                </CustomText>
              </View>
            </>
          )}
        />
      </View>

      {/* Icon Picker Trigger */}
      <Pressable style={styles.formGroup} onPress={onOpenIconPicker}>
        <CustomText fontWeightVariant="medium" style={styles.label}>
          ICON
        </CustomText>
        <Controller
          control={control}
          name="icon"
          render={({ field: { value: iconValue } }) => (
            <Controller
              control={control}
              name="iconColor"
              render={({ field: { value: colorValue } }) => (
                <View style={styles.iconPickerContainer}>
                  <View style={styles.iconPreviewRow}>
                    {iconValue && (
                      <CustomIcon
                        name={iconValue as ICON_NAMES}
                        size={28}
                        color={colorValue || "#000"}
                      />
                    )}
                    <CustomText style={styles.pickerHintText}>
                      {!iconValue && "Select Icon"}
                    </CustomText>
                  </View>

                  <Pressable
                    style={styles.colorPickerContainer}
                    onPress={onOpenIconPicker}
                  >
                    {colorValue ? (
                      <View
                        style={[
                          styles.colorPicker,
                          { backgroundColor: colorValue },
                        ]}
                      />
                    ) : (
                      <View style={[styles.colorPicker, styles.noColorPicker]}>
                        <View style={styles.diagonalLine} />
                      </View>
                    )}
                  </Pressable>
                </View>
              )}
            />
          )}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  formContainer: {
    marginTop: 24,
    gap: 12,
  },
  formGroup: {
    marginBottom: 16,
    gap: 4,
  },
  label: {
    fontSize: 12,
    color: "#636363",
    marginBottom: 8,
  },
  backgroundColorPickerContainer: {
    flexDirection: "row",
    gap: 8,
  },
  backgroundColorPicker: {
    width: 42,
    marginRight: 8,
    height: 42,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: "transparent",
  },
  noColorPicker: {
    backgroundColor: "#fff",
    borderColor: "#e2e2e2",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  diagonalLine: {
    width: "140%",
    height: 1,
    backgroundColor: "#ff0000",
    transform: [{ rotate: "-45deg" }],
  },
  selectedColor: {
    borderColor: "#000",
  },
  inputContainer: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    minHeight: 51,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  descriptionInput: {
    minHeight: 80,
  },
  charCountContainer: {
    alignSelf: "flex-end",
  },
  charCount: {
    fontSize: 12,
    color: "#636363",
  },
  iconPickerContainer: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    minHeight: 60,
    backgroundColor: "#ededed",
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconPreviewRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  noIconPlaceholder: {
    width: 28,
    height: 28,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
    justifyContent: "center",
    borderStyle: "dashed",
  },
  noIconText: {
    fontSize: 8,
    color: "#666",
    textAlign: "center",
  },
  pickerHintText: {
    fontSize: 14,
    color: "#636363",
  },
  colorPickerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  colorPicker: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
});
