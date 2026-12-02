import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Dynamically set authDomain based on current environment to support production domain ainova.edgeone.dev
const dynamicConfig = { ...firebaseConfig };
if (typeof window !== 'undefined') {
  if (window.location.hostname === 'ainova.edgeone.dev') {
    dynamicConfig.authDomain = 'ainova.edgeone.dev';
  } else {
    // Use standard firebaseapp domain for AI Studio preview/dev environment and localhost
    dynamicConfig.authDomain = 'methodical-pivot-mszp9.firebaseapp.com';
  }
}

const app = initializeApp(dynamicConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

