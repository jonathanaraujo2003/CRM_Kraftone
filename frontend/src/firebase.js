import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBryH0jd4fYuBC45hALqXbut1hZoDkph6k",
  authDomain: "kraftone-crm.firebaseapp.com",
  projectId: "kraftone-crm",
  storageBucket: "kraftone-crm.firebasestorage.app",
  messagingSenderId: "197820366554",
  appId: "1:197820366554:web:2d680e3a55ba38fe532fe3"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Inicializa Firestore e Auth
export const db = getFirestore(app);
export const auth = getAuth(app);