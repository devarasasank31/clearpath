import { initializeApp } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";

// ✅ Your Firebase config (CORRECT)
const firebaseConfig = {
  apiKey: "AIzaSyDhU4sKlw8fJsQ-fxZCjTtvOmj1q0qpCkE",
  authDomain: "ambulance-alert-b0df0.firebaseapp.com",
  projectId: "ambulance-alert-b0df0",
  storageBucket: "ambulance-alert-b0df0.firebasestorage.app",
  messagingSenderId: "240558408070",
  appId: "1:240558408070:web:e07152cde81925c68bec07",
};

// ✅ Initialize Firebase (ONLY ONCE)
const app = initializeApp(firebaseConfig);

// ✅ Messaging setup
const messaging = getMessaging(app);

// 🔑 GET DEVICE TOKEN (IMPORTANT)
export const getDeviceToken = async () => {
  try {
    const token = await getToken(messaging, {
      vapidKey: "BHa3jcu0OiVWVswRICicRiyvowJdBKD7WuGWXuyrXe7tKDXmKtWFydTIN2Y5cys_NBBdcZ-_wUZg6nu3VZL41A", // 🔥 IMPORTANT
    });

    if (token) {
      console.log("📱 Device Token:", token);
      return token;
    } else {
      console.log("No token available");
    }
  } catch (err) {
    console.log("❌ Token error:", err);
  }
};