import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBRVsqW69upBRQLuFmgca_o21cOnTcQU10",
  authDomain: "notification-frontend-44e68.firebaseapp.com",
  projectId: "notification-frontend-44e68",
  storageBucket: "notification-frontend-44e68.firebasestorage.app",
  messagingSenderId: "998313563203",
  appId: "1:998313563203:web:178a2cc41a8487075130f6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

// Analytics only on client-side
let analytics;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) analytics = getAnalytics(app);
  });
}

export { analytics };
export default app;
