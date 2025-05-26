// firebase.js
// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  getDoc,
  doc,
  writeBatch,
  addDoc,
  updateDoc,
  setDoc,
  query,
  where,
} from "https://www.gstatic.com/firebasejs/10.11.1/firebase-firestore.js";
import {
  getAuth,
  onAuthStateChanged,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/10.11.1/firebase-auth.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBmR2h5KGMEhmOrOYd7tvth90JC1jwS6d0",
  authDomain: "fbla-129d7.firebaseapp.com",
  projectId: "fbla-129d7",
  storageBucket: "fbla-129d7.appspot.com",
  messagingSenderId: "767876717712",
  appId: "1:767876717712:web:16b0bb1f98785881c88c15",
  measurementId: "G-YNB4RY70ZZ",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// Export the services for use in other files
export {
  db,
  auth,
  collection,
  getDocs,
  getDoc,
  doc,
  writeBatch,
  onAuthStateChanged,
  signOut,
  addDoc,
  updateDoc,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  getAuth,
  getFirestore,
  setDoc,
  query,
  where,
};
