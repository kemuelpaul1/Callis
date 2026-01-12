import { Dimensions, StyleSheet } from "react-native";
import { COLORS } from "./constants";

const { width } = Dimensions.get("window");

export const SHARED_STYLES = StyleSheet.create({
  slideContainer: {
    flex: 1,
    width,
    alignItems: "center",
    paddingTop: 100,
  },
  illustrationContainer: {
    height: 350,
    width: width,
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: {
    paddingHorizontal: 40,
    alignItems: "center",
    marginTop: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: COLORS.text,
    textAlign: "center",
    marginBottom: 12,
    fontFamily: "System",
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 24,
  },
});
