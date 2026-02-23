import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env?.VITE_FIREBASE_API_KEY || "AIzaSyArKF7GTO8bgeO-Pr316O2QJUL2TQTWvD0",
  authDomain: import.meta.env?.VITE_FIREBASE_AUTH_DOMAIN || "canta-kids.firebaseapp.com",
  projectId: import.meta.env?.VITE_FIREBASE_PROJECT_ID || "canta-kids",
  storageBucket: import.meta.env?.VITE_FIREBASE_STORAGE_BUCKET || "canta-kids.firebasestorage.app",
  messagingSenderId: import.meta.env?.VITE_FIREBASE_MESSAGING_SENDER_ID || "1081172061664",
  appId: import.meta.env?.VITE_FIREBASE_APP_ID || "1:1081172061664:web:1f8e5917f9694bfcfc0f85"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);