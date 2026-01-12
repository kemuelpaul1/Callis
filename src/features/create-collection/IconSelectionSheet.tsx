import { USER_ICON_COLORS } from "@/src/constants/colors";
import { ICON_NAMES, USER_ICONS } from "@/src/constants/icons";
import CustomIcon from "@/src/shared/component/custom-icon";
import CustomText from "@/src/shared/component/custom-text";
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import React, { forwardRef, useCallback, useMemo, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type IconSelectionSheetProps = {
  themeStyles: any;
  onClose: () => void;
  onSelect: (icon: string | undefined, color: string | undefined) => void;
  initialIcon?: string;
  initialColor?: string;
};

const IconSelectionSheet = forwardRef<
  BottomSheetModal,
  IconSelectionSheetProps
>(({ themeStyles, onClose, onSelect, initialIcon, initialColor }, ref) => {
  const insets = useSafeAreaInsets();
  const snapPoints = useMemo(() => ["85%"], []);
  const [selectedIcon, setSelectedIcon] = useState<string>(
    initialIcon || "drizzle-icon" // Fallback or first icon
  );
  const [selectedColor, setSelectedColor] = useState<string>(
    initialColor || USER_ICON_COLORS[0]
  );

  const handleDone = () => {
    onSelect(selectedIcon, selectedColor);
    // @ts-ignore
    ref?.current?.dismiss();
  };

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    []
  );

  return (
    <BottomSheetModal
      ref={ref}
      animationConfigs={{
        duration: 150,
      }}
      enableDynamicSizing={false}
      backdropComponent={renderBackdrop}
      backgroundStyle={[themeStyles.bottomSheet, themeStyles.container]}
      handleIndicatorStyle={{ backgroundColor: "#E5E5E5" }}
      onDismiss={onClose}
      snapPoints={["85%"]}
    >
      <BottomSheetView
        style={[styles.contentContainer, { paddingBottom: insets.bottom + 16 }]}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={() => {
              // @ts-ignore
              ref?.current?.dismiss();
            }}
          >
            <CustomText
              style={[styles.headerAction]} // Orange-ish cancel
            >
              Cancel
            </CustomText>
          </Pressable>
          <CustomText fontWeightVariant="bold" style={styles.title}>
            Choose Icon
          </CustomText>
          <Pressable onPress={handleDone}>
            <CustomText
              style={[styles.headerAction]} // Orange-ish done
              fontWeightVariant="bold"
            >
              Done
            </CustomText>
          </Pressable>
        </View>

        {/* Preview */}
        <View style={styles.previewContainer}>
          <CustomIcon
            name={selectedIcon as ICON_NAMES}
            size={80}
            color={selectedColor}
          />
        </View>

        {/* Color Picker */}
        <View style={styles.colorPickerContainer}>
          <BottomSheetScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.colorList}
          >
            <Pressable
              onPress={() => setSelectedColor("")}
              style={[
                styles.colorOption,
                styles.noColorOption,
                !selectedColor && styles.selectedColorOption,
              ]}
            >
              <View style={styles.diagonalLine} />
            </Pressable>
            {USER_ICON_COLORS.map((color) => (
              <Pressable
                key={color}
                onPress={() => setSelectedColor(color)}
                style={[
                  styles.colorOption,
                  { backgroundColor: color },
                  selectedColor === color && styles.selectedColorOption,
                ]}
              >
                {selectedColor === color && (
                  <View style={styles.selectedColorIndicator} />
                )}
              </Pressable>
            ))}
          </BottomSheetScrollView>
        </View>

        <View style={styles.divider} />

        {/* Icon Grid */}
        <BottomSheetScrollView contentContainerStyle={styles.iconGrid}>
          <Pressable
            onPress={() => setSelectedIcon("")}
            style={[
              styles.iconOption,
              !selectedIcon && {
                backgroundColor: themeStyles.secondaryIcon.color + "20",
              },
            ]}
          >
            <View style={styles.noIconIndicator}>
              <View
                style={[
                  styles.diagonalLine,
                  { backgroundColor: themeStyles.secondaryIcon.color },
                ]}
              />
            </View>
            <CustomText
              style={{
                fontSize: 10,
                marginTop: 4,
                color: themeStyles.secondaryIcon.color,
              }}
            >
              None
            </CustomText>
          </Pressable>
          {Object.keys(USER_ICONS).map((iconKey) => {
            const isSelected = selectedIcon === iconKey;
            return (
              <Pressable
                key={iconKey}
                onPress={() => setSelectedIcon(iconKey)}
                style={[
                  styles.iconOption,
                  isSelected && {
                    backgroundColor: themeStyles.secondaryIcon.color + "20",
                  }, // Slight highlight
                ]}
              >
                <CustomIcon
                  name={iconKey as ICON_NAMES}
                  size={32}
                  color={
                    isSelected ? selectedColor : themeStyles.secondaryIcon.color
                  }
                />
              </Pressable>
            );
          })}
          {/* Add extra padding at bottom for safe area if scrollview goes long */}
          <View style={{ height: 40, width: "100%" }} />
        </BottomSheetScrollView>
      </BottomSheetView>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerAction: {
    fontSize: 16,
  },
  title: {
    fontSize: 18,
  },
  previewContainer: {
    alignItems: "center",
    paddingVertical: 32,
  },
  colorPickerContainer: {
    paddingVertical: 12,
    marginBottom: 12,
  },
  colorList: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 16,
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  noColorOption: {
    backgroundColor: "#fff",
    borderColor: "#e2e2e2",
    borderWidth: 1,
    overflow: "hidden",
  },
  diagonalLine: {
    width: "140%",
    height: 1,
    backgroundColor: "#ff0000",
    transform: [{ rotate: "-45deg" }],
  },
  selectedColorOption: {
    borderWidth: 2,
    borderColor: "#e2e2e2", // Ring around selected
  },
  selectedColorIndicator: {
    width: 46, // Outer ring size simulated or just rely on border
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    borderColor: "#4b4b4b", // Dark ring
    position: "absolute",
  },
  divider: {
    height: 1,
    backgroundColor: "#e2e2e2",
    marginHorizontal: 16,
    marginBottom: 16,
  },
  iconGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
    justifyContent: "space-between",
  },
  iconOption: {
    width: "18%", // Approx 4-5 per row
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    borderRadius: 12,
  },
  noIconIndicator: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
});

export default IconSelectionSheet;
