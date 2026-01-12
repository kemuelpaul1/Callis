import { ICON_NAMES } from "@/src/constants/icons";
import CustomIcon from "@/src/shared/component/custom-icon";
import CustomText from "@/src/shared/component/custom-text";
import { StyleSheet, useWindowDimensions, View } from "react-native";

type CollectionPreviewProps = {
  name?: string;
  description?: string;
  icon?: string;
  iconColor?: string;
  backgroundColor?: string;
};

export default function CollectionPreview({
  name,
  description,
  icon,
  iconColor,
  backgroundColor,
}: CollectionPreviewProps) {
  const { width } = useWindowDimensions();
  const cardWidth = width * 0.5;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.card,
          { width: cardWidth },
          { backgroundColor: backgroundColor || "#fff" },
          { borderColor: backgroundColor ? "transparent" : "#e2e2e2" },
        ]}
      >
        <View style={styles.iconContainer}>
          {icon ? (
            <CustomIcon
              name={icon as ICON_NAMES}
              size={36}
              color={iconColor || "#4b4b4b"}
            />
          ) : (
            <View style={{ height: 36 }} />
          )}
        </View>
        <View style={styles.textContainer}>
          <CustomText
            fontWeightVariant="bold"
            style={styles.name}
            props={{ numberOfLines: 1 }}
          >
            {name || "Title"}
          </CustomText>
          <CustomText
            fontWeightVariant="regular"
            style={styles.description}
            props={{ numberOfLines: 2 }}
          >
            {description || "Subtitle"}
          </CustomText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    minHeight: 160,
    justifyContent: "space-between",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 5,
  },
  iconContainer: {
    justifyContent: "center",
  },
  textContainer: {
    justifyContent: "center",
    gap: 4,
  },
  name: {
    fontSize: 16,
    color: "#000",
  },
  description: {
    fontSize: 14,
    color: "#636363",
  },
});
