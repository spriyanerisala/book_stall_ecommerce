// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth,GoogleAuthProvider,signInWithPopup} from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC89-BSlz2Ei555ib7tep9c-qFc-TkPlwc",
  authDomain: "book-stall-ecommerce-oauth.firebaseapp.com",
  projectId: "book-stall-ecommerce-oauth",
  storageBucket: "book-stall-ecommerce-oauth.firebasestorage.app",
  messagingSenderId: "355759731132",
  appId: "1:355759731132:web:4f2fbab544e43beed1bbb9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export {auth,googleProvider,signInWithPopup};