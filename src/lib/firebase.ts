// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  "projectId": "anime-suggester-23jz3",
  "appId": "1:201703986308:web:00a3328f26aeef4b4f1ed1",
  "storageBucket": "anime-suggester-23jz3.firebasestorage.app",
  "apiKey": "AIzaSyA-o4wpLlQkLFO1tIDkaJxCUZ7krPusVxg",
  "authDomain": "anime-suggester-23jz3.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "201703986308"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const firestore = getFirestore(app);
