// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA2s_KLYkOLKiOkpu2z_IMS1cL1P0yWXTs",
  authDomain: "week7-zehao.firebaseapp.com",
  projectId: "week7-zehao",
  storageBucket: "week7-zehao.firebasestorage.app",
  messagingSenderId: "94413469515",
  appId: "1:94413469515:web:19aa219709c8a4f8a81ace"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
export default db;