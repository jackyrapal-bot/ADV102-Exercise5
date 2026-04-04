import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, FacebookAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCPAwixYgiiDY67JAf94omTViwCzm30-so",
  authDomain: "adv102-exercise7.firebaseapp.com",
  projectId: "adv102-exercise7",
  storageBucket: "adv102-exercise7.firebasestorage.app",
  messagingSenderId: "419448801921",
  appId: "1:419448801921:web:3a06d9151b091f97b6db80",
  measurementId: "G-MJTQMLC5D0"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const facebookProvider = new FacebookAuthProvider();