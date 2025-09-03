
import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  projectId: "anime-suggester-23jz3",
  appId: "1:201703986308:web:00a3328f26aeef4b4f1ed1",
  storageBucket: "anime-suggester-23jz3.firebasestorage.app",
  apiKey: "AIzaSyA-o4wpLlQkLFO1tIDkaJxCUZ7krPusVxg",
  authDomain: "anime-suggester-23jz3.firebaseapp.com",
  messagingSenderId: "201703986308",
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

const db = getFirestore(app);

export { db };
