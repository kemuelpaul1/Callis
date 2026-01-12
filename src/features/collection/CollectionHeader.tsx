import CustomIcon from "@/src/shared/component/custom-icon";
import CustomText from "@/src/shared/component/custom-text";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

interface CollectionHeaderProps {
  id?: string;
  name?: string;
  icon?: string | null;
  iconColor?: string | null;
  color?: string | null;
  description?: string | null;
  onBack: () => void;
  onEdit: () => void;
}

export const CollectionHeader = ({
  id,
  name,
  icon,
  iconColor,
  color,
  description,
  onBack,
  onEdit,
}: CollectionHeaderProps) => {
  return (
    <View style={styles.header}>
      {/* Action Row */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          onPress={onBack}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <View style={styles.rightActions}>
          <TouchableOpacity onPress={onEdit} style={styles.actionButton}>
            <Ionicons name="pencil" size={24} color="#1F2937" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => {}} style={styles.actionButton}>
            <Ionicons name="ellipsis-horizontal" size={24} color="#1F2937" />
          </TouchableOpacity>
        </View>
      </View>

      {icon && (
        <View style={[styles.iconContainer]}>
          <CustomIcon
            name={icon as any}
            size={42}
            color={iconColor || "#1F2937"}
          />
        </View>
      )}
      <CustomText style={styles.headerTitle} fontWeightVariant="bold">
        {name || "Development Collection"}
      </CustomText>
      <CustomText style={styles.headerSubtitle}>
        {description || "No description"}
      </CustomText>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    backgroundColor: "#FFFFFF",
    paddingTop: 16,
    alignItems: "flex-start",
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 20,
    alignItems: "center",
  },
  rightActions: {
    flexDirection: "row",
    gap: 16,
  },
  actionButton: {
    padding: 4,
  },
  iconContainer: {
    width: 56,
    height: 56,
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  iconText: {
    fontSize: 32,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#6B7280",
  },
});
