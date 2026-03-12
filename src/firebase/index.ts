
'use client';

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';
import { firebaseConfig } from './config';

/**
 * Initialise Firebase uniquement si les clés de configuration sont présentes.
 * Cela évite les crashs 'invalid-api-key' si les variables d'environnement manquent.
 */
export function initializeFirebase() {
  const isConfigValid = !!firebaseConfig.apiKey && firebaseConfig.apiKey !== 'votre_cle_api';
  
  if (!isConfigValid) {
    console.warn("Firebase n'est pas configuré. Veuillez remplir les variables d'environnement dans .env");
    // Retourne des instances nulles ou gérées pour éviter le crash immédiat
    return { app: null as any, db: null as any, auth: null as any };
  }

  const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const auth = getAuth(app);

  return { app, db, auth };
}

export * from './provider';
export * from './client-provider';
