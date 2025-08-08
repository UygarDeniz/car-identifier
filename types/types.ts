export interface CarInfo {
  brand: string;
  model: string;
  year: string;
  confidence: number;
}

export interface HistoryEntry {
  id: string;
  userId: string;
  imageUri: string;
  carInfo: CarInfo;
  timestamp: Date;
}