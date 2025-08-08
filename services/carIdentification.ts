import { functions } from "@/firebaseConfig";
import { CarInfo } from "@/types/types";
import * as FileSystem from "expo-file-system";
import * as ImageManipulator from "expo-image-manipulator";
import { httpsCallable } from "firebase/functions";

export type CarResult = {
  success: boolean;
  carInfo: CarInfo;
};

export class CarIdentificationService {
  /**
   * Resize image to a manageable size
   */
  private static async resizeImage(uri: string): Promise<string> {
    const manipResult = await ImageManipulator.manipulateAsync(
      uri,
      [{ resize: { width: 800 } }],
      { compress: 0.7, format: ImageManipulator.SaveFormat.JPEG }
    );
    return manipResult.uri;
  }

  /**
   * Convert image URI to base64 string
   */
  private static async imageToBase64(uri: string): Promise<string> {
    try {
      const base64 = await FileSystem.readAsStringAsync(uri, {
        encoding: FileSystem.EncodingType.Base64,
      });
      return base64;
    } catch (error) {
      console.error("Error converting image to base64:", error);
      throw new Error("Failed to process image");
    }
  }

  /**
   * Identify car from image
   */
  static async identifyCar(imageUri: string): Promise<CarResult> {
    try {
      const resizedImageUri = await this.resizeImage(imageUri);

      const identifyCar = httpsCallable(functions, "identifyCar");
      const base64Image = await this.imageToBase64(resizedImageUri);

      const response = await identifyCar({ image: base64Image });

      const result = response.data as CarResult;

      return result;
    } catch (error: any) {
      console.error("Error identifying car:", error);

      if (error.code === "functions/unauthenticated") {
        throw new Error("Please sign in to use this feature");
      } else if (error.code === "functions/permission-denied") {
        throw new Error("You don't have permission to use this feature");
      } else {
        throw new Error("Failed to identify car. Please try again.");
      }
    }
  }
}
