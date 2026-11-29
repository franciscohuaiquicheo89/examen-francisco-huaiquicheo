import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBaqNPGAV0opAQVHq6ZnUaO9-cEHEbWtzU",
  authDomain: "examen-francisco-huaiquicheo.firebaseapp.com",
  projectId: "examen-francisco-huaiquicheo",
  storageBucket: "examen-francisco-huaiquicheo.firebasestorage.app",
  messagingSenderId: "2749428371",
  appId: "1:2749428371:web:e8833a08ec9d2937eed366"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);