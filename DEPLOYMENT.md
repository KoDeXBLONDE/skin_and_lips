# Guide de Déploiement SKIN & LiPS (Mis à jour)

Votre dépôt est déjà configuré (`remote origin already exists`). Voici les étapes finales :

## 1. Envoyer sur GitHub

Tapez cette commande dans votre terminal :
```bash
git push -u origin main
```

**Si vous avez une erreur "Permission denied" (SSH) :**
Exécutez ces deux commandes pour passer par l'authentification standard :
```bash
git remote set-url origin https://github.com/KoDeXBLONDE/skin_and_lips.git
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

Votre boutique de luxe sera en ligne en quelques minutes !