import CollectionList from "@/src/features/library/CollectionList";
import LibraryHeader from "@/src/features/library/LibraryHeader";
import { useCollections } from "@/src/features/library/use-library";
import CustomFab from "@/src/shared/component/custom-fab";
import CustomText from "@/src/shared/component/custom-text";
import { useTheme } from "@/src/theme/useTheme";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LibraryScreen() {
  const { themeStyles } = useTheme();
  const { data: collections, isLoading, error } = useCollections();

  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCollections = useMemo(() => {
    if (!collections) return [];
    if (!searchQuery.trim()) return collections;

    return collections.filter((collection) =>
      collection.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [collections, searchQuery]);

  if (isLoading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.center]}>
        <CustomText>Error loading collections</CustomText>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <SafeAreaView
        style={[styles.safeArea, themeStyles.container]}
        edges={["top"]}
      >
        <LibraryHeader
          isSearching={isSearching}
          searchQuery={searchQuery}
          onSearchQueryChanged={setSearchQuery}
          onStartSearch={() => setIsSearching(true)}
          onStopSearch={() => {
            setIsSearching(false);
            setSearchQuery("");
          }}
        />
        <CollectionList
          collections={filteredCollections}
          isSearching={isSearching && searchQuery.length > 0}
          themeStyles={themeStyles}
        />
        <CustomFab
          onPress={() => {
            router.push("/general/create-collection");
          }}
          icon="plus-filled"
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
