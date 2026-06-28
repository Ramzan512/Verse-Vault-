import { initializeApp } from 'firebase/app';
import { getAuth, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { initializeFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDXPpayq5tj5XC4MBayJj95jK5yesEtFFs",
  authDomain: "versevault-6f7a2.firebaseapp.com",
  projectId: "versevault-6f7a2",
  storageBucket: "versevault-6f7a2.firebasestorage.app",
  messagingSenderId: "214412402807",
  appId: "1:214412402807:web:e78fc335ca95b714e8e672",
  measurementId: "G-NV3R69DY20"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Explicitly set persistence to LOCAL
setPersistence(auth, browserLocalPersistence).catch(console.error);

export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true
}, 'ai-studio-d1fd59f6-862f-4551-8a54-fb17e75dc889');


