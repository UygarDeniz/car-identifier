import { storage } from "@/firebaseConfig";
import * as ImageManipulator from "expo-image-manipulator";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";

export class StorageService {
  private static readonly IMAGES_FOLDER = "car_images";

  /**
   * Compress image for storage (smaller size for history viewing)
   */
  private static async compressImageForStorage(uri: string): Promise<string> {
    const manipResult = await ImageManipulator.manipulateAsync(
      uri,
      [{ resize: { width: 400 } }],
      {
        compress: 0.5,
        format: ImageManipulator.SaveFormat.JPEG,
      }
    );
    return manipResult.uri;
  }

  /**
   * Upload image to Firebase Storage and return download URL
   */
  static async uploadImage(
    userId: string,
    localImageUri: string
  ): Promise<string> {
    try {
      const compressedUri = await this.compressImageForStorage(localImageUri);

      const timestamp = Date.now();
      const filename = `${timestamp}.jpg`;
      const storagePath = `${this.IMAGES_FOLDER}/${userId}/${filename}`;

      const storageRef = ref(storage, storagePath);

      const response = await fetch(compressedUri);
      const blob = await response.blob();

      const uploadResult = await uploadBytes(storageRef, blob);

      const downloadURL = await getDownloadURL(uploadResult.ref);

      return downloadURL;
    } catch {
      throw new Error("Failed to upload image to storage");
    }
  }
}
