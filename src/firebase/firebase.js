import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
	apiKey: "AIzaSyBDTq5MG4ORpRKZVbgLj8BihyNm6vwkuxA",
	authDomain: "instagram-clone-31d79.firebaseapp.com",
	projectId: "instagram-clone-31d79",
	storageBucket: "instagram-clone-31d79.appspot.com",
	messagingSenderId: "555221904615",
	appId: "1:555221904615:web:5b7691bbe4704ab06a0642",
	measurementId: "G-WC5G3NSJD0"
  };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const firestore = getFirestore(app);
const storage = getStorage(app);

export { app, auth, firestore, storage };
