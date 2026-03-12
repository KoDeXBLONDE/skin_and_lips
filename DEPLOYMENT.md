# Guide de Déploiement SKIN & LiPS

Ce guide contient les étapes pour envoyer votre code sur GitHub et le déployer sur Vercel.

## 1. Nettoyer et Reprendre (Si besoin)

Si votre terminal est encombré ou si vous avez eu une erreur, tapez :
```bash
clear
```

## 2. Envoyer sur GitHub

Si vous voyez le message "nothing to commit", cela signifie que vos fichiers sont déjà enregistrés localement. Passez directement à l'étape "Connecter" ou "Envoyer".

```bash
# Initialiser Git (si ce n'est pas déjà fait)
git init

# Ajouter les fichiers
git add .

# Sauvegarder (Si rien à sauvegarder, passez à la suite)
git commit -m "Déploiement SKIN & LiPS"

# Créer la branche principale
git branch -M main

# Connecter à votre dépôt
# Option A (SSH) :
git remote add origin git@github.com:KoDeXBLONDE/skin_and_lips.git
# Option B (Si l'option A échoue, utilisez HTTPS) :
# git remote set-url origin https://github.com/KoDeXBLONDE/skin_and_lips.git

# Envoyer
git push -u origin main
```

## 3. Déployer sur Vercel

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