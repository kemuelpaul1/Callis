import { useCreateQuiz } from "@/src/features/collection/use-collection";
import { useAuth } from "@/src/providers/AuthProvider";
import { generateId } from "@/src/shared/utils/id";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function CreateQuizScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const collectionId = typeof id === "string" ? id : id?.[0];
  const { session } = useAuth();
  const insets = useSafeAreaInsets();
  const createQuizMutation = useCreateQuiz();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSave = async () => {
    if (!title.trim() || !collectionId || !session?.user?.id) return;

    try {
      createQuizMutation.mutate(
        {
          id: generateId(),
          collectionId,
          userId: session.user.id,
          title: title.trim(),
          description: description.trim() || null,
          createdAt: new Date().toISOString(),
          syncStatus: "created",
        },
        {
          onSuccess: () => {
            router.back();
          },
        }
      );
    } catch (error) {
      console.error("Failed to create quiz", error);
    }
  };

  const isSaving = createQuizMutation.isPending;

  return (
    <View style={[styles.container]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.closeButton}
        >
          <Ionicons name="close" size={24} color="#1A1A2E" />
        </TouchableOpacity>
        <Text style={styles.title}>New Quiz</Text>
        <TouchableOpacity
          onPress={handleSave}
          disabled={!title.trim() || isSaving}
          style={[
            styles.createButton,
            { opacity: !title.trim() || isSaving ? 0.5 : 1 },
          ]}
        >
          {isSaving ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text style={styles.createButtonText}>Create</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Form */}
      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Title</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. History of Rome"
            value={title}
            onChangeText={setTitle}
            placeholderTextColor="#C7C7CC"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Description (Optional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Add a brief description..."
            value={description}
            onChangeText={setDescription}
            placeholderTextColor="#C7C7CC"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FE",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5EA",
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    color: "#1A1A2E",
  },
  closeButton: {
    padding: 4,
  },
  createButton: {
    backgroundColor: "#6C63FF",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  createButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },
  form: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#8E8E93",
    marginBottom: 8,
    textTransform: "uppercase",
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: "#1A1A2E",
    borderWidth: 1,
    borderColor: "#E5E5EA",
  },
  textArea: {
    minHeight: 120,
    paddingTop: 16,
  },
});
