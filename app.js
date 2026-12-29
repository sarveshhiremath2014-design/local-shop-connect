
import { auth, db } from "./firebase.js";

const status = document.getElementById("firebaseStatus");

if (status) {
  status.textContent = "Firebase SDK initialized successfully!";
  status.style.color = "green";
}

console.log("Firebase Authentication initialized:", auth);
console.log("Firestore initialized:", db);
