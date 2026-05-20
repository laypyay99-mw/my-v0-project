
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "my-v0-project-65186428-c2129.firebaseapp.com",
  projectId: "my-v0-project-65186428-c2129",
  storageBucket: "my-v0-project-65186428-c2129.firebasestorage.app",
  messagingSenderId: "26915788287",
  appId: "1:26915788287:web:6673fa1f446b234fa3c3ca"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
