'use client';

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';
import { firebaseConfig } from './config';

/**
 * Initialise Firebase de manière sécurisée.
 * Vérifie si la configuration est valide avant de tenter l'initialisation.
 */
export function initializeFirebase() {
  const isConfigValid = 
    !!firebaseConfig.apiKey && 
    firebaseConfig.apiKey !== 'votre_cle_api' && 
    firebaseConfig.apiKey.length > 10;
  
  if (!isConfigValid) {
    if (typeof window !== 'undefined') {
      console.warn("Firebase n'est pas encore configuré. L'application fonctionne en mode limité.");
    }
    return { app: null, db: null, auth: null };
  }

  try {
    const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    const db = getFirestore(app);
    const auth = getAuth(app);
    return { app, db, auth };
  } catch (error) {
    console.error("Erreur lors de l'initialisation Firebase:", error);
    return { app: null, db: null, auth: null };
  }
}

export * from './provider';
export * from './client-provider';
