import CustomIcon from "@/src/shared/component/custom-icon";
import CustomText from "@/src/shared/component/custom-text";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import CollectionItemSheet from "./CollectionItemSheet";
import DeleteConfirmationModal from "./DeleteConfirmationModal";
import { useDeleteCollection, useUpdateCollection } from "./use-library";

interface CollectionListProps {
  themeStyles: any;
  isSearching?: boolean;
  collections: {
    id: string;
    name: string;
    color?: string | null;
    description?: string | null;
    icon?: string | null;
    iconColor?: string | null;
    isFavorite?: boolean;
  }[];
}

export default function CollectionList({
  themeStyles,
  isSearching,
  collections,
}: CollectionListProps) {
  const { width } = useWindowDimensions();
  const cardWidth = (width - 48) / 2;
  const [selectedCollection, setSelectedCollection] = useState<{
    id: string;
    name: string;
    isFavorite?: boolean;
  } | null>(null);

  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [collectionToDelete, setCollectionToDelete] = useState<string | null>(
    null
  );

  const deleteCollectionMutation = useDeleteCollection();
  const updateCollectionMutation = useUpdateCollection();

  // TODO: Implement actual handlers for actions
  const handleFavorite = () => {
    if (selectedCollection?.id) {
      updateCollectionMutation.mutate({
        id: selectedCollection.id,
        data: {
          isFavorite: !selectedCollection.isFavorite,
        },
      });
    }
    setSelectedCollection(null);
  };

  const handleEdit = () => {
    if (selectedCollection?.id) {
      router.push({
        pathname: "/general/create-collection",
        params: { id: selectedCollection.id },
      });
    }
    setSelectedCollection(null);
  };

  const handleDelete = () => {
    if (selectedCollection?.id) {
      setCollectionToDelete(selectedCollection.id);
      setDeleteModalVisible(true);
    }
    setSelectedCollection(null);
  };

  const confirmDelete = () => {
    if (collectionToDelete) {
      deleteCollectionMutation.mutate(collectionToDelete, {
        onSuccess: () => {
          setDeleteModalVisible(false);
          setCollectionToDelete(null);
        },
      });
    }
  };

  return (
    <>
      <FlatList
        data={collections}
        keyExtractor={(item) => item.id}
        numColumns={2}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Image
              source={
                isSearching
                  ? require("@/src/assets/images/states/empty-collection-search.png")
                  : require("@/src/assets/images/states/empty-collection.png")
              }
              style={styles.emptyImage}
              resizeMode="contain"
            />
            <CustomText style={styles.textEmpty} fontWeightVariant="medium">
              {isSearching
                ? "No collections found matching your search."
                : "You don't have any collections."}
            </CustomText>
            {!isSearching && (
              <Pressable
                style={({ pressed }) => [
                  styles.button,
                  themeStyles.buttonContainer,
                  pressed && styles.pressed,
                ]}
                onPress={() => router.push("/general/create-collection")}
              >
                <CustomText
                  style={[themeStyles.buttonPrimaryText]}
                  fontWeightVariant="medium"
                >
                  Create one now
                </CustomText>
              </Pressable>
            )}
          </View>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <Pressable
            delayLongPress={200}
            onLongPress={() => setSelectedCollection(item)}
            style={({ pressed }) => [
              styles.card,
              { width: cardWidth },
              { backgroundColor: item.color || "#fff" },
              { borderWidth: item.color ? 0 : 1 },
              { borderColor: item.color || "#e2e2e2" },
              pressed && styles.pressed,
            ]}
            onPress={() =>
              router.push({
                pathname: "/general/collection",
                params: { id: item.id },
              })
            }
          >
            {item.icon ? (
              <CustomIcon
                name={item.icon as any}
                size={36}
                color={item.iconColor || "#4b4b4bff"}
              />
            ) : (
              <View />
            )}
            <View style={styles.cardContent}>
              <CustomText style={styles.name} fontWeightVariant="bold">
                {item.name}
              </CustomText>
              <CustomText
                style={styles.description}
                props={{ numberOfLines: 2 }}
              >
                {item.description ? item.description : "No description"}
              </CustomText>
            </View>
            {item.isFavorite && (
              <View style={styles.favoriteIcon}>
                <Ionicons name="heart" size={16} color="#FF3B30" />
              </View>
            )}
          </Pressable>
        )}
      />
      <CollectionItemSheet
        visible={!!selectedCollection}
        onClose={() => setSelectedCollection(null)}
        onFavorite={handleFavorite}
        onEdit={handleEdit}
        onDelete={handleDelete}
        collectionName={selectedCollection?.name}
        isFavorite={selectedCollection?.isFavorite}
        themeStyles={themeStyles}
      />
      <DeleteConfirmationModal
        visible={deleteModalVisible}
        onClose={() => {
          setDeleteModalVisible(false);
          setCollectionToDelete(null);
        }}
        onConfirm={confirmDelete}
        isLoading={deleteCollectionMutation.isPending}
      />
    </>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    padding: 8,
    paddingBottom: 100, // Add padding for fab
  },
  card: {
    margin: 8,
    padding: 16,
    borderRadius: 12,
    minHeight: 160,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 5,
    justifyContent: "space-between",
  },
  cardContent: {
    justifyContent: "center",
  },
  emptyContainer: {
    flex: 1,
    marginTop: 32,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  button: {
    padding: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyImage: {
    width: 150,
    height: 100,
    opacity: 0.5,
  },
  textEmpty: {
    fontSize: 16,
    paddingHorizontal: 32,
    textAlign: "center",
    color: "#636363ff",
  },
  pressed: {
    transform: [{ scale: 0.98 }],
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000",
  },
  description: {
    fontSize: 12,
    color: "#636363ff",
    marginTop: 4,
  },
  favoriteIcon: {
    position: "absolute",
    top: 12,
    right: 12,
  },
});
