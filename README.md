# La Mano · Showroom

Pages publiques des pièces La Mano exposées en showroom. Chaque QR code imprimé ouvre une page : `https://showroom.lamano.africa/01/` à `/08/`.

## Modifier un texte, une dimension, ajouter une pièce
1. Modifier `data/pieces.json` (seule source des contenus, FR et EN).
2. Lancer `python3 build.py` : régénère les pages et `assets/data.js`.
3. Publier (commit + push). GitHub Pages met le site à jour en 1 à 2 minutes.

## Prix
- `data/prix.json` (prix affiché, statut vente / reservee / vendue, précision FR/EN) est écrit par le bouton
  « Publier les prix » de l'app Direction (Atelier > Showroom), depuis l'onglet « 6. Catalogue showroom » du fichier
  Coût de production. Ne pas le modifier à la main : la prochaine publication l'écraserait.
- Jamais de coût, de matières ni de prix plancher dans ce dépôt (il est public).
- Le lien « Forme un salon avec… » vient du champ `avec` de la pièce dans `data/pieces.json`.

## Règles
- Une adresse imprimée sur un QR ne change jamais. On change le contenu, pas l'URL.
- Nouvelle pièce = nouveau numéro (09, 10...), jamais réutiliser un numéro.
- Photos : `img/NN.jpg` (1200 px max), aperçu partage `img/NN_og.jpg` (1200x630), croquis `croquis/NN.jpg`.
- Vidéo : identifiant YouTube ou mp4 léger dans `data/pieces.json` > `video`. Vide = bloc caché.
- Ne jamais mettre de script interne (Apps Script, Sheets) dans ce dépôt : il est public.
