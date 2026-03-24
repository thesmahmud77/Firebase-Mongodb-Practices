// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBOH6y_EWaWvjkwHIrzeNcCsi3aFpHKLJ8",
  authDomain: "fir-practices-01.firebaseapp.com",
  projectId: "fir-practices-01",
  storageBucket: "fir-practices-01.firebasestorage.app",
  messagingSenderId: "284816252677",
  appId: "1:284816252677:web:afd181b1e912f0cdb3e16c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
