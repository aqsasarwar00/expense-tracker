import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAwEesWAnL2NKmmU8stz-9GxSLjQjmouhI",
  authDomain: "expense-tracker-5af0b.firebaseapp.com",
  projectId: "expense-tracker-5af0b",
  storageBucket: "expense-tracker-5af0b.firebasestorage.app",
  messagingSenderId: "964143932479",
  appId: "1:964143932479:web:f4ec4e33e939281880848a",
  measurementId: "G-JVM0K49T9F",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);