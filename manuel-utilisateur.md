# Manuel utilisateur — TestVMA

## Installation (une seule fois, en ligne)
1. Ouvrir l'adresse GitHub Pages de l'application (https obligatoire) dans Chrome (tablette Android / ordinateur).
2. Menu ⋮ → **Installer l'application** (ou « Ajouter à l'écran d'accueil »). L'icône s'appelle **TestVMA**.
3. L'application s'ouvre ensuite en plein écran et fonctionne **hors connexion**.

## Mises à jour
- À chaque ouverture (avec réseau), l'application récupère la dernière version publiée.
- Si une nouvelle version existe, un bandeau s'affiche en bas : « Nouvelle version disponible : JJ/MM/AAAA-N ». Appuyer sur **Mettre à jour** pour recharger (ne pas le faire pendant un test en cours : choisir « Plus tard »).
- La version installée est affichée en haut à droite (ex. `v06/12/2026-1`).
- Hors connexion, la dernière version déjà chargée reste utilisable.

## Publier une mise à jour (développeur)
Modifier le numéro de version aux 3 endroits : `APP_VERSION` dans testVMA.html, `VERSION` dans sw.js, `version.json`. Format `JJ/MM/AAAA-N` (N = 1, 2… si plusieurs mises à jour le même jour). Puis pousser sur GitHub.

## Onglet Sauvegardes
L'onglet **💾 Sauvegardes** regroupe : Sauvegarder sur Drive, Sauvegarder .json (export des données) et Restaurer .json.
