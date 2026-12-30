// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  
  apiKey: "AIzaSyAvtVGqiMQhk6ck9X8RtPinIHrnaQtB5mM",
  authDomain: "local-shop-connect-6c1bd.firebaseapp.com",
  projectId: "local-shop-connect-6c1bd",
  storageBucket: "local-shop-connect-6c1bd.firebasestorage.app",
  messagingSenderId: "295017403301",
  appId: "1:295017403301:web:4998fe4612989eaa80ce4c",
  measurementId: "G-LT2BW95PDR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
