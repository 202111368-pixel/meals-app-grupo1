import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

export const firebaseConfig = {
  apiKey: "AIzaSyDWShw5pyq5IsV8b0GQUIIV5mqfbcEWaTo",
  authDomain: "urp-2025-2-meals-app.firebaseapp.com",
  databaseURL: "https://urp-2025-2-meals-app-default-rtdb.firebaseio.com",
  projectId: "urp-2025-2-meals-app",
  storageBucket: "urp-2025-2-meals-app.firebasestorage.app",
  messagingSenderId: "401391290897",
  appId: "1:401391290897:web:57bd0ea7f0c1d70e047fb0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth
export const auth = getAuth(app);