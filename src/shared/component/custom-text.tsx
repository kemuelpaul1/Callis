import React from "react";
import {
  StyleProp,
  StyleSheet,
  Text,
  TextProps,
  TextStyle,
} from "react-native";

type FontFamily = "Inter" | "Poppins";
type FontWeight =
  | "regular"
  | "medium"
  | "semi-bold"
  | "bold"
  | "extra-bold"
  | "black";

// Key Value Pair: If regular font weight then it must be 400Regular
const fontWeightMap = {
  regular: "400Regular",
  medium: "500Medium",
  "semi-bold": "600SemiBold",
  bold: "700Bold",
  "extra-bold": "800ExtraBold",
  black: "900Black",
};

interface CustomTextProps {
  fontFamily?: FontFamily;
  fontWeightVariant?: FontWeight;
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
  props?: TextProps;
}

export default function CustomText({
  children,
  style,
  fontFamily = "Inter",
  fontWeightVariant = "regular",
  props,
}: CustomTextProps) {
  const formattedVariant = fontWeightMap[fontWeightVariant];
  return (
    <Text
      style={[style, { fontFamily: fontFamily + "_" + formattedVariant }]}
      {...props}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({});
