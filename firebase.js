
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAvtVGqiMQhk6ck9X8RtPinIHrnaQtB5mM",
  authDomain: "local-shop-connect-6c1bd.firebaseapp.com",
  databaseURL: "https://local-shop-connect-6c1bd-default-rtdb.firebaseio.com",
  projectId: "local-shop-connect-6c1bd",
  storageBucket: "local-shop-connect-6c1bd.firebasestorage.app",
  messagingSenderId: "295017403301",
  appId: "1:295017403301:web:4998fe4612989eaa80ce4c",
  measurementId: "G-LT2BW95PDR"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

console.log("Local Shop Connect Firebase initialized!");
