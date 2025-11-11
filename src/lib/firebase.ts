import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB1TAm39dRoHHkMR-YSxLi6OplBpmY3hWk",
  authDomain: "ecom-2bd31.firebaseapp.com",
  projectId: "ecom-2bd31",
  storageBucket: "ecom-2bd31.firebasestorage.app",
  messagingSenderId: "652245196807",
  appId: "1:652245196807:web:48042a08d9bb5757908aa2"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
