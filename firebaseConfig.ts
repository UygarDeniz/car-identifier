import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getReactNativePersistence,
  initializeAuth
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyB4Mws6iu4i2R_Zy5lcqLa_PKkj1OT2OTY",
  authDomain: "car-identifier-d98b8.firebaseapp.com",
  projectId: "car-identifier-d98b8",
  storageBucket: "car-identifier-d98b8.firebasestorage.app",
  messagingSenderId: "857793554760",
  appId: "1:857793554760:web:f0542f1aced2c684a7eb7d",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const functions = getFunctions(app, "us-central1");
export const db = getFirestore(app);
export const storage = getStorage(app);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});




