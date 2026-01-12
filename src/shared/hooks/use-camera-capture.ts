import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Alert } from "react-native";

export interface UseCameraCaptureResult {
  photo: string | null;
  takePhoto: () => Promise<string | null>;
  isLoading: boolean;
  error: string | null;
  setPhoto: (uri: string | null) => void;
}

export const useCameraCapture = (): UseCameraCaptureResult => {
  const [photo, setPhoto] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const takePhoto = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== "granted") {
        const msg = "Permission to access camera was denied";
        setError(msg);
        Alert.alert(
          "Permission needed",
          "Sorry, we need camera permissions to make this work!"
        );
        return null;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.6,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const uri = result.assets[0].uri;
        setPhoto(uri);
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

  return { photo, takePhoto, isLoading, error, setPhoto };
};
