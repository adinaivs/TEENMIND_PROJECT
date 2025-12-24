// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth'; // ✅ добавлено

const firebaseConfig = {
  apiKey: "AIzaSyBFWwg6ZR8K1lr6I8qfmSlE0YQtzWRPg00",
  authDomain: "teenmind-5e1cf.firebaseapp.com",
  projectId: "teenmind-5e1cf",
  storageBucket: "teenmind-5e1cf.firebasestorage.app",
  messagingSenderId: "989859051995",
  appId: "1:989859051995:web:8e18f75e6936f254280ffe",
  measurementId: "G-EVBB4J6WR4"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app); // ✅ добавлено
