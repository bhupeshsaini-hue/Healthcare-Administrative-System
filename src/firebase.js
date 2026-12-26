// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = { 
    apiKey: "AIzaSyAxVmlKgqsX5jwNSchQ0aHzrSa0kMmWS3s",
    authDomain: "medicare-c9f0c.firebaseapp.com",
    projectId: "medicare-c9f0c",
    storageBucket: "medicare-c9f0c.firebasestorage.app",
    messagingSenderId: "947181168331",
    appId: "1:947181168331:web:8c4d5b6390864e411e5d4e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);


