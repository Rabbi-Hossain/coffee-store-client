// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAlDuOmz2r0UxA2A5d8KN7NCf5WwgB30Ig",
  authDomain: "coffee-store-project-f5f5d.firebaseapp.com",
  projectId: "coffee-store-project-f5f5d",
  storageBucket: "coffee-store-project-f5f5d.firebasestorage.app",
  messagingSenderId: "373427429065",
  appId: "1:373427429065:web:b69b01734b3153e9f47718"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);