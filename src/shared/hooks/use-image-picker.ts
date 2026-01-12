import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Alert } from "react-native";

export interface UseImagePickerResult {
  image: string | null;
  pickImage: () => Promise<string | null>;
  isLoading: boolean;
  error: string | null;
  setImage: (uri: string | null) => void;
}

export const useImagePicker = (): UseImagePickerResult => {
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pickImage = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        const msg = "Permission to access media library was denied";
        setError(msg);
        Alert.alert(
          "Permission needed",
          "Sorry, we need camera roll permissions to make this work!"
        );
        return null;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.6,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const uri = result.assets[0].uri;
        setImage(uri);
        return uri;
      }
      return null;
    } catch (e) {
      const msg = e instanceof Error ? e.message : "An unknown error occurred";
      setError(msg);
      console.error(e);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { image, pickImage, isLoading, error, setImage };
};
