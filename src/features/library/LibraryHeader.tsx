import CustomText from "@/src/shared/component/custom-text";
import { useTheme } from "@/src/theme/useTheme";
import { Ionicons, MaterialIcons, Octicons } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

interface LibraryHeaderProps {
  isSearching: boolean;
  searchQuery: string;
  onSearchQueryChanged: (query: string) => void;
  onStartSearch: () => void;
  onStopSearch: () => void;
}

export default function LibraryHeader({
  isSearching,
  searchQuery,
  onSearchQueryChanged,
  onStartSearch,
  onStopSearch,
}: LibraryHeaderProps) {
  const { themeStyles } = useTheme();
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (isSearching) {
      inputRef.current?.focus();
    }
  }, [isSearching]);

  if (isSearching) {
    return (
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <TextInput
            ref={inputRef}
            style={styles.searchInput}
            placeholder="Search collections..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={onSearchQueryChanged}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <Pressable
              onPress={() => onSearchQueryChanged("")}
              style={styles.clearButton}
            >
              <Ionicons name="close-circle" size={20} color="#999" />
            </Pressable>
          )}
        </View>
        <Pressable onPress={onStopSearch}>
          <CustomText
            style={[styles.cancelText, { color: themeStyles.primaryColor }]}
            fontWeightVariant="medium"
          >
            Cancel
          </CustomText>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.header}>
      <CustomText fontWeightVariant="bold" style={styles.headerTitle}>
        Library
      </CustomText>
      <View style={styles.headerActions}>
        <Pressable onPress={onStartSearch}>
          <Octicons name="search" size={24} color="black" />
        </Pressable>
        <Pressable>
          <MaterialIcons name="more-vert" size={28} color="black" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    height: 60,
  },
  headerTitle: {
    fontSize: 24,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0F0F0",
    borderRadius: 8,
    paddingHorizontal: 12,
    marginRight: 16,
    height: 40,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#000",
    paddingVertical: 0,
  },
  clearButton: {
    marginLeft: 8,
  },
  cancelText: {
    fontSize: 16,
    color: "#0000FF",
  },
});
