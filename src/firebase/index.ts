'use client';

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { firebaseConfig } from './config';

/**
 * Initialise Firebase de manière sécurisée pour éviter les erreurs de build.
 */
export function initializeFirebase() {
  // Vérification basique de la présence de la clé API
  const isConfigValid = typeof firebaseConfig.apiKey === 'string' && firebaseConfig.apiKey.length > 10;
  
  if (!isConfigValid) {
    if (typeof window !== 'undefined') {
      console.warn("Firebase n'est pas configuré. Vérifiez vos variables d'environnement.");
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
