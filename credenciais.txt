// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDwkGOTx7YGa8jcV9E0TbrTPU7QKBXQivk",
  authDomain: "prova1-134e2.firebaseapp.com",
  projectId: "prova1-134e2",
  storageBucket: "prova1-134e2.firebasestorage.app",
  messagingSenderId: "153855862923",
  appId: "1:153855862923:web:9179765ca726c3aeb04c8e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);