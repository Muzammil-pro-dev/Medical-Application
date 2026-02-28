import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyD0sJWN6mhWkvtzr7M33mLl6NoXddU0oFM",
    authDomain: "hakathon-project-8270d.firebaseapp.com",
    projectId: "hakathon-project-8270d",
    storageBucket: "hakathon-project-8270d.appspot.com",
    messagingSenderId: "394244958427",
    appId: "1:394244958427:web:5f7eb77ebbd10a706c04fe"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
