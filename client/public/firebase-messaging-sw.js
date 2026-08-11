importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDhU4sKlw8fJsQ-fxZCjTtvOmj1q0qpCkE",
  authDomain: "ambulance-alert-b0df0.firebaseapp.com",
  projectId: "ambulance-alert-b0df0",
  messagingSenderId: "240558408070",
  appId: "1:240558408070:web:e07152cde81925c68bec07",
});

const messaging = firebase.messaging();