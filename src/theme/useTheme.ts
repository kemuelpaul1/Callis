import { StyleSheet, useColorScheme } from "react-native";
import { darkColors, lightColors, ThemeColors } from "./colors";

export const createStyles = (theme: ThemeColors) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.background,
    },
    bottomTabs: { backgroundColor: theme.bottomTabs },
    input: {
      backgroundColor: theme.surface,
    },
    buttonContainer: {
      backgroundColor: theme.primary,
    },
    buttonPrimaryText: {
      color: theme.buttonPrimaryText,
    },
    bottomSheet: {
      backgroundColor: theme.bottomSheet,
    },
    text: {
      color: theme.text,
    },
    subtext: {
      color: theme.textSecondary,
    },
    placeholder: {
      color: theme.placeholder,
    },
    secondaryIcon: {
      color: theme.secondaryIcon,
    },
  });

export function useTheme(): {
  themeStyles: any;
  theme: ThemeColors;
} {
  //     scheme === "dark" ? darkColors : lightColors

  const scheme = useColorScheme();
  const themeStyles = createStyles(
    scheme === "dark" ? darkColors : lightColors
  );
  return { themeStyles, theme: scheme === "dark" ? darkColors : lightColors };
}
