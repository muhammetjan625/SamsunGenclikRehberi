import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { Platform } from 'react-native';
// Auth fonksiyonları
import { initializeAuth, getAuth, getReactNativePersistence, browserLocalPersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyAoZYqjUWTKuzxEJ1dihbMHg1Uv5lNpEqQ",
  authDomain: "samsungenclik-5bc4e.firebaseapp.com",
  projectId: "samsungenclik-5bc4e",
  storageBucket: "samsungenclik-5bc4e.firebasestorage.app",
  messagingSenderId: "525532715893",
  appId: "1:525532715893:web:4f6f7c83c7429a1bffd13c"
};

const app = initializeApp(firebaseConfig);

// 👇 SİHİRLİ DOKUNUŞ BURADA: Bu yorum satırı hataları susturur.
/** @type {any} */
let auth;

if (Platform.OS === 'web') {
  auth = getAuth(app);
  auth.setPersistence(browserLocalPersistence);
} else {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
  });
}

export { auth };
export const db = getFirestore(app);
export const storage = getStorage(app);