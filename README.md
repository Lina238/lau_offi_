# Portfolio Lau_offi 🐉

Site portfolio en 3D (React + Three.js / React Three Fiber), style dessin : deux dragons (feu et glace) animés, rendus avec un effet encre + papier.

- Modèle 3D : `public/models/dragon.glb` (version allégée de ton fichier, 1,4 Mo au lieu de 13,7 Mo)
- Effet dessin : `src/three/SketchEffect.js`

## Modifier le contenu
Tout le texte, les liens, les clips et la date du tournoi sont dans **`src/data.js`**.

- **Twitch / YouTube** : remplace les liens `https://www.twitch.tv/` et `https://www.youtube.com/` par tes chaînes.
- **Clips TikTok** : l'`id` est le numéro à la fin du lien (`tiktok.com/@lau_off0/video/XXXXXXXX`). Ajoute la miniature dans `public/media/tt-<id>.jpg`.
- **Reels Instagram** : le code est la partie après `/reel/` dans le lien.
- **Tournoi** : change `date` quand le jour exact est fixé (le compte à rebours suit).
- **Photo** : remplace `public/media/avatar.jpg`.

## Lancer en local
```bash
npm install
npm run dev
```

## Mettre en ligne sur Vercel
1. Crée un dépôt GitHub et envoie ce dossier dedans.
2. Sur [vercel.com](https://vercel.com) → **Add New… → Project** → importe le dépôt.
3. Vercel détecte **Vite** tout seul (build : `npm run build`, dossier : `dist`). Clique sur **Deploy**.

Ou en ligne de commande : `npm i -g vercel` puis `vercel` dans ce dossier.
"# lau_offi_" 
