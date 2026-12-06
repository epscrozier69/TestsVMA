# Spécifications fonctionnelles — TestVMA

## PWA et versions
- Application installable (nom/icône « TestVMA »), utilisable hors ligne sur tablette et ordinateur ; bibliothèque Excel embarquée (aucun CDN).
- Numéro de version au format `JJ/MM/AAAA-N`, affiché dans l'en-tête.
- À l'ouverture et au retour en ligne, `version.json` est comparé à la version installée ; si différente, notification « Nouvelle version disponible » avec bouton de mise à jour (jamais de rechargement automatique, pour ne pas interrompre un test).
- Les données (élèves, groupes, résultats) restent stockées sur l'appareil (localStorage) et ne sont pas affectées par les mises à jour.

## Sauvegardes
- Un onglet dédié regroupe la sauvegarde Drive et l'export/import JSON des données (élèves, groupes, résultats).
