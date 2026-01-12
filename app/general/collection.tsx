import CustomFab from "@/src/shared/component/custom-fab";
import { useTheme } from "@/src/theme/useTheme";
import { router, useLocalSearchParams } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  View,
} from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  CollectionHeader,
  CollectionTabs,
  FlashcardsFAB,
  FlashcardsList,
  NotesFAB,
  NotesList,
  QuizzesList,
} from "../../src/features/collection";
import { useCollectionQuizzes } from "../../src/features/collection/use-collection";
import { useCollection } from "../../src/features/library/use-library";

const { width } = Dimensions.get("window");

// Sample Data
const FLASHCARDS = Array.from({ length: 10 }).map((_, i) => ({
  id: i.toString(),
  title: `Flashcard Set ${i + 1}`,
  count: `${(i + 1) * 12} cards`,
}));

const NOTES = Array.from({ length: 8 }).map((_, i) => ({
  id: i.toString(),
  title: `Note ${i + 1}`,
  preview: "This is a quick summary of the note content...",
  date: "2 days ago",
}));

const TABS = ["Quizzes", "Flashcards", "Notes"];

export default function CollectionScreen() {
  const { id } = useLocalSearchParams();
  const { themeStyles } = useTheme();
  const collectionId = typeof id === "string" ? id : id?.[0]; // Ensure string
  const { data: collection } = useCollection(collectionId);
  const { data: quizzes } = useCollectionQuizzes(collectionId);

  const [activeTab, setActiveTab] = useState(0);
  const scrollViewRef = useRef<Animated.ScrollView>(null);
  const insets = useSafeAreaInsets();

  const handleTabPress = (index: number) => {
    setActiveTab(index);
    scrollViewRef.current?.scrollTo({ x: index * width, animated: true });
  };

  const handleMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const scrollX = event.nativeEvent.contentOffset.x;
      const index = Math.round(scrollX / width);
      if (index !== activeTab) {
        setActiveTab(index);
      }
    },
    [activeTab]
  );

  const handleQuizPress = (quizId: string) => {
    console.log("Navigate to quiz:", quizId);
    router.push({
      pathname: "/general/quiz",
      params: { id: quizId },
    });
    // TEMPORARY: Just log it. The user task was to refactor the list.
  };

  return (
    <View style={styles.container}>
      {/* Content Container */}
      <View style={[styles.contentContainer, { paddingTop: insets.top }]}>
        <CollectionHeader
          id={collectionId}
          name={collection?.name}
          icon={collection?.icon}
          color={collection?.color}
          iconColor={collection?.iconColor}
          description={collection?.description}
          onBack={() => router.back()}
          onEdit={() =>
            router.push({
              pathname: "/general/create-collection",
              params: { id: collectionId },
            })
          }
        />

        <CollectionTabs
          tabs={TABS}
          activeTab={activeTab}
          onTabPress={handleTabPress}
        />

        {/* Horizontal Pager */}
        <Animated.ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          scrollEventThrottle={16}
          removeClippedSubviews
          contentContainerStyle={{ width: width * TABS.length }}
        >
          {/* Quizzes Page (Replaces Questions) */}
          <View style={{ width, flex: 1 }}>
            <QuizzesList data={quizzes || []} onPress={handleQuizPress} />
            <CustomFab
              icon="plus-filled"
              onPress={() =>
                router.push({
                  pathname: "/general/create-quiz",
                  params: { id: collectionId },
                })
              }
            />
          </View>

          {/* Flashcards Page */}
          <View style={{ width, flex: 1 }}>
            <FlashcardsList data={FLASHCARDS} />
            <FlashcardsFAB />
          </View>

          {/* Notes Page */}
          <View style={{ width, flex: 1 }}>
            <NotesList data={NOTES} />
            <NotesFAB />
          </View>
        </Animated.ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  contentContainer: {
    flex: 1,
    zIndex: 1,
  },
});
