import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// The user will provide their Firebase config details later.
// Currently using empty strings as placeholders so the app won't crash immediately,
// though Auth/Firestore calls will fail until real keys are provided.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || ""
};

const app = firebaseConfig.apiKey ? initializeApp(firebaseConfig) : null;

// Export mock objects if API key is missing so the app doesn't crash on load
export const auth = app ? getAuth(app) : { 
  currentUser: null, 
  onAuthStateChanged: () => () => {} 
};

export const db = app ? getFirestore(app) : null;
