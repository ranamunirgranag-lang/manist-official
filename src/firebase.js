// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAOgGnbD3ZLYUkJWaXOVFe7CHrd5pNvhBg",
  authDomain: "dost-shop-8566c.firebaseapp.com",
  projectId: "dost-shop-8566c",
  storageBucket: "dost-shop-8566c.firebasestorage.app",
  messagingSenderId: "835856783635",
  appId: "1:835856783635:web:9c467edfb17ef1bea222e6"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);