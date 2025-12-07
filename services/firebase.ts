import { initializeApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

// Handle environment variables or injected globals
const getFirebaseConfig = () => {
  // @ts-ignore - Injected by the runtime environment if available
  if (typeof __firebase_config !== 'undefined') {
    // @ts-ignore
    return JSON.parse(__firebase_config);
  }
  
  // Fallback for standard development (Placeholder)
  return {
    apiKey: process.env.API_KEY || "mock-key",
    authDomain: "mock-domain.firebaseapp.com",
    projectId: "mock-project",
    storageBucket: "mock-bucket",
    messagingSenderId: "000000000",
    appId: "1:00000000:web:00000000"
  };
};

// @ts-ignore - Injected by the runtime environment
export const APP_ID = typeof __app_id !== 'undefined' ? __app_id : 'guru-wali-app';

const firebaseConfig = getFirebaseConfig();
export const app: FirebaseApp = initializeApp(firebaseConfig);
export const auth: Auth = getAuth(app);
export const db: Firestore = getFirestore(app);
