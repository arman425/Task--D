// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCHEDHE6KFjMh_h8bxFaFVdULsNaYqKw2A",
  authDomain: "task9-4c054.firebaseapp.com",
  projectId: "task9-4c054",
  storageBucket: "task9-4c054.firebasestorage.app",
  messagingSenderId: "57517152487",
  appId: "1:57517152487:web:80634f462e1d51a4b6aa42",
  measurementId: "G-6XP1ELK2W8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth
export const auth = getAuth(app);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Analytics (optional)
export const analytics = getAnalytics(app);