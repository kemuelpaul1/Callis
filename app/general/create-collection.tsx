import CustomText from "@/src/shared/component/custom-text";
import { useTheme } from "@/src/theme/useTheme";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useRef } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CollectionForm from "@/src/features/create-collection/CollectionForm";
import CollectionPreview from "@/src/features/create-collection/CollectionPreview";
import {
  CreateCollectionInput,
  CreateCollectionSchema,
} from "@/src/features/create-collection/createCollectionSchema";
import IconSelectionSheet from "@/src/features/create-collection/IconSelectionSheet";
import {
  useCollection,
  useCreateCollection,
  useUpdateCollection,
} from "@/src/features/library/use-library";
import {
  BottomSheetModal,
  BottomSheetModalProvider,
} from "@gorhom/bottom-sheet";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";

import { useAuth } from "@/src/providers/AuthProvider";
import { generateId } from "@/src/shared/utils/id";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

export default function CreateCollection() {
  const { themeStyles } = useTheme();
  const iconSheetRef = useRef<BottomSheetModal>(null);
  const { session } = useAuth();

  const { id } = useLocalSearchParams<{ id: string }>();
  const isEditMode = !!id;

  const { data: collectionToEdit, isLoading: isLoadingCollection } =
    useCollection(id);

  const { mutate: createCollection, isPending: isCreating } =
    useCreateCollection();
  const { mutate: updateCollection, isPending: isUpdating } =
    useUpdateCollection();

  const isPending = isCreating || isUpdating;

  const {
    control,
    handleSubmit,
    formState: { isValid },
    setValue,
  } = useForm<CreateCollectionInput>({
    resolver: zodResolver(CreateCollectionSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      description: "",
      icon: undefined,
      iconColor: undefined,
      backgroundColor: "", // Default to first color
    },
  });

  // Pre-fill form when editing
  useEffect(() => {
    if (collectionToEdit) {
      setValue("name", collectionToEdit.name);
      setValue("description", collectionToEdit.description || "");
      setValue("icon", collectionToEdit.icon || undefined);
      setValue("iconColor", collectionToEdit.iconColor || undefined);
      setValue("backgroundColor", collectionToEdit.color || "");
    }
  }, [collectionToEdit, setValue]);

  const formValues = useWatch({ control });

  const onSubmit = (data: CreateCollectionInput) => {
    if (!session?.user?.id) return;

    if (isEditMode && id) {
      updateCollection(
        {
          id,
          data: {
            name: data.name,
            description: data.description,
            icon: data.icon,
            color: data.backgroundColor,
            iconColor: data.iconColor,
          },
        },
        {
          onSuccess: () => {
            router.back();
          },
        }
      );
    } else {
      createCollection(
        {
          id: generateId(),
          userId: session.user.id,
          name: data.name,
          description: data.description,
          icon: data.icon,
          color: data.backgroundColor, // background color
          createdAt: new Date().toISOString(),
        },
        {
          onSuccess: () => {
            router.back();
          },
        }
      );
    }
  };

  return (
    <BottomSheetModalProvider>
      <View style={styles.container}>
        <SafeAreaView style={[styles.safeArea, themeStyles.container]}>
          <View style={styles.header}>
            <Pressable onPress={() => router.back()} disabled={isPending}>
              <CustomText fontWeightVariant="medium" style={styles.actionText}>
                Cancel
              </CustomText>
            </Pressable>
            <CustomText fontWeightVariant="bold" style={styles.title}>
              {isEditMode ? "Edit Collection" : "Create Collection"}
            </CustomText>
            <Pressable
              onPress={handleSubmit(onSubmit)}
              disabled={!isValid || isPending}
              style={{ opacity: !isValid || isPending ? 0.5 : 1 }}
            >
              <CustomText fontWeightVariant="medium" style={styles.actionText}>
                {isEditMode ? "Update" : "Save"}
              </CustomText>
            </Pressable>
          </View>

          <KeyboardAwareScrollView
            bottomOffset={100}
            showsVerticalScrollIndicator={false}
          >
            <CollectionPreview
              name={formValues.name}
              description={formValues.description}
              icon={formValues.icon}
              iconColor={formValues.iconColor}
              backgroundColor={formValues.backgroundColor}
            />

            <CollectionForm
              control={control}
              onOpenIconPicker={() => iconSheetRef.current?.present()}
            />
          </KeyboardAwareScrollView>
        </SafeAreaView>
        <IconSelectionSheet
          ref={iconSheetRef}
          themeStyles={themeStyles}
          onClose={() => iconSheetRef.current?.dismiss()}
          onSelect={(icon, color) => {
            const finalIcon = icon || undefined;
            const finalColor = color || undefined;

            setValue("icon", finalIcon, {
              shouldValidate: true,
              shouldDirty: true,
            });
            setValue("iconColor", finalColor, {
              shouldValidate: true,
              shouldDirty: true,
            });
          }}
          initialIcon={formValues.icon}
          initialColor={formValues.iconColor}
        />
      </View>
    </BottomSheetModalProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    padding: 16,
    paddingVertical: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
    justifyContent: "space-between",
  },
  title: {
    fontSize: 18,
  },
  actionText: {
    fontSize: 16,
  },
});
