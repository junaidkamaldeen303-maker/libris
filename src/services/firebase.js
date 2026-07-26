import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, sendPasswordResetEmail, sendEmailVerification } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDEj5DBrEtqO90d9TngWfahpi5J6jT3ms8",
  authDomain: "studio-2412101597-e3601.firebaseapp.com",
  databaseURL: "https://studio-2412101597-e3601-default-rtdb.firebaseio.com",
  projectId: "studio-2412101597-e3601",
  storageBucket: "studio-2412101597-e3601.firebasestorage.app",
  messagingSenderId: "625822190420",
  appId: "1:625822190420:web:268b9dd6f1b24a128496c1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);

// Helper functions
export const resetPassword = (email) => sendPasswordResetEmail(auth, email);
export const verifyEmail = () => sendEmailVerification(auth.currentUser);

export default app;