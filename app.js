// ==========================================
// 🔥 PAISAPAY - app.js (Common Code)
// ==========================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } 
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } 
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ✅ Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyC6421R1kr0jYwUJFbjB2YzIerlJw_cdLc",
  authDomain: "reelhub-24616.firebaseapp.com",
  projectId: "reelhub-24616",
  storageBucket: "reelhub-24616.appspot.com",
  messagingSenderId: "397521504045",
  appId: "1:397521504045:web:bf6d3652a7375fd632b5a4"
};

// ✅ Init
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// ✅ Constants
export const COINS_PER_RUPEE = 120;       // 120 Coins = ₹1
export const MIN_WITHDRAW_COINS = 1200;   // 1200 Coins = ₹10
export const ADMIN_EMAIL = "Reehubreelhub@gmail.com";

// 🔐 Login Check
export async function checkLogin() {
  return new Promise((resolve) => {
    onAuthStateChanged(auth, (user) => {
      if (!user) {
        localStorage.removeItem("paisapay_user");
        resolve(null);
        return;
      }
      const userData = {
        uid: user.uid,
        name: user.displayName || user.email?.split("@")[0] || "User",
        email: user.email || "",
        photo: user.photoURL || ""
      };
      localStorage.setItem("paisapay_user", JSON.stringify(userData));
      resolve(userData);
    });
  });
}

// 👤 User Document Ensure
export async function ensureUserDoc(user) {
  const userRef = doc(db, "users", user.uid);
  const snap = await getDoc(userRef);

  if (!snap.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      name: user.name,
      email: user.email,
      photo: user.photo,
      coins: 0,
      todayEarn: 0,
      totalEarn: 0,
      weekEarn: 0,
      referralCode: "PP" + user.uid.slice(0, 6).toUpperCase(),
      createdAt: new Date()
    });
    return { coins: 0, todayEarn: 0, totalEarn: 0, weekEarn: 0 };
  }
  return snap.data();
}

// 🔓 Logout
export async function logoutUser() {
  await signOut(auth);
  localStorage.removeItem("paisapay_user");
  location.href = "auth.html";
}

// 🔒 Protect Page
export async function protectPage(contentId, navId = "bottomNav") {
  const user = await checkLogin();
  if (!user) {
    const lockMsg = document.getElementById("lockMsg");
    if (lockMsg) lockMsg.style.display = "block";
    return null;
  }
  const content = document.getElementById(contentId);
  if (content) content.style.display = "block";
  const nav = document.getElementById(navId);
  if (nav) nav.style.display = "flex";
  return user;
}

// 💰 Coins to Rupees
export function coinsToRupees(coins) {
  return (coins / COINS_PER_RUPEE).toFixed(2);
}