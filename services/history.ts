import { db } from "@/firebaseConfig";
import { CarInfo, HistoryEntry } from "@/types/types";
import {
  addDoc,
  collection,
  DocumentSnapshot,
  getDocs,
  limit,
  orderBy,
  Query,
  query,
  startAfter,
  Timestamp,
  where,
} from "firebase/firestore";

import { StorageService } from "./storage";

export class HistoryService {
  private static readonly COLLECTION_NAME = "car_history";

  /**
   * Save a car analysis result to user's history
   */
  static async saveAnalysisResult(
    userId: string,
    localImageUri: string,
    carInfo: CarInfo
  ): Promise<string> {
    try {
      const cloudImageUrl = await StorageService.uploadImage(
        userId,
        localImageUri
      );

      const historyEntry = {
        userId,
        imageUri: cloudImageUrl,
        carInfo,
        timestamp: Timestamp.now(),
      };

      const docRef = await addDoc(
        collection(db, this.COLLECTION_NAME),
        historyEntry
      );

      return docRef.id;
    } catch {
      throw new Error("Failed to save analysis result to history");
    }
  }

  /**
   * Get initial batch of user's car identification history
   */
  static async getUserHistory(
    userId: string,
    limitCount: number = 2,
    lastDocument: DocumentSnapshot | null
  ): Promise<{
    entries: HistoryEntry[];
    lastDoc: DocumentSnapshot | null;
    hasNextPage: boolean;
  }> {
    try {
      let q: Query;
      if (lastDocument) {
        q = query(
          collection(db, this.COLLECTION_NAME),
          where("userId", "==", userId),
          orderBy("timestamp", "desc"),
          limit(limitCount),
          startAfter(lastDocument)
        );
      } else {
        q = query(
          collection(db, this.COLLECTION_NAME),
          where("userId", "==", userId),
          orderBy("timestamp", "desc"),
          limit(limitCount)
        );
      }
      const querySnapshot = await getDocs(q);
      const lastDoc = querySnapshot.docs[querySnapshot.docs.length - 1] || null;
      const hasNextPage = await this.hasNextPage(userId, lastDoc);
      
      const entries: HistoryEntry[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        entries.push({
          id: doc.id,
          userId: data.userId,
          imageUri: data.imageUri,
          carInfo: data.carInfo,
          timestamp: data.timestamp.toDate(),
        });
      });


      return { entries, lastDoc, hasNextPage };
    } catch {
      throw new Error("Failed to fetch history");
    }
  }

  private static async hasNextPage(
    userId: string,
    lastDocument: DocumentSnapshot
  ): Promise<boolean> {
   
    const q = query(
      collection(db, this.COLLECTION_NAME),
      where("userId", "==", userId),
      orderBy("timestamp", "desc"),
      limit(1),
      startAfter(lastDocument)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.size > 0;
  }
}
