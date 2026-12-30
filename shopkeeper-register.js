
import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

import {
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const form = document.getElementById("shopkeeperForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const ownerName =
    document.getElementById("ownerName").value.trim();

  const shopName =
    document.getElementById("shopName").value.trim();

  const email =
    document.getElementById("email").value.trim();

  const phone =
    document.getElementById("phone").value.trim();

  const shopAddress =
    document.getElementById("shopAddress").value.trim();

  const password =
    document.getElementById("password").value;

  message.textContent = "Creating shopkeeper account...";

  const submitButton = form.querySelector("button[type='submit']");
  submitButton.disabled = true;

  try {
    const result = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = result.user;

    await updateProfile(user, {
      displayName: ownerName
    });

    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      ownerName: ownerName,
      shopName: shopName,
      email: email,
      phone: phone,
      shopAddress: shopAddress,
      role: "shopkeeper",
      createdAt: serverTimestamp()
    });

    await sendEmailVerification(user);

    message.textContent =
      "Registration successful! Please verify your email.";

    form.reset();

  } catch (error) {
    console.error("Shopkeeper registration error:", error);

    message.textContent = error.message;

  } finally {
    submitButton.disabled = false;
  }
});
