import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCEZFWvOUGe9z6QnUveKu0zIBrAlFsDwgk",
  authDomain: "website-for-rental-house.firebaseapp.com",
  projectId: "website-for-rental-house",
  storageBucket: "website-for-rental-house.firebasestorage.app",
  messagingSenderId: "903963106438",
  appId: "1:903963106438:web:f33bb91d2a522961f28507",
  measurementId: "G-1QFB2LB7SP"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const provider = new GoogleAuthProvider();

