# Guide de Déploiement SKIN & LiPS

Ce guide contient les étapes pour envoyer votre code sur GitHub et le déployer sur Vercel.

## 1. Envoyer sur GitHub

Ouvrez le terminal en bas de l'éditeur et tapez ces commandes :

```bash
# Initialiser Git
git init

# Ajouter les fichiers (votre .env est protégé par .gitignore)
git add .

# Sauvegarder
git commit -m "Déploiement initial SKIN & LiPS"

# Créer la branche principale
git branch -M main

# Connecter à votre dépôt (URL que vous avez fournie)
git remote add origin git@github.com:KoDeXBLONDE/skin_and_lips.git

# Envoyer
git push -u origin main
```

## 2. Déployer sur Vercel

1. Rendez-vous sur [Vercel.com](https://vercel.com).
2. Cliquez sur **Add New** > **Project**.
3. Importez le dépôt `skin_and_lips`.
4. Dans **Environment Variables**, ajoutez les clés de votre fichier `.env` :
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
5. Cliquez sur **Deploy**.

Votre boutique sera en ligne en quelques minutes !