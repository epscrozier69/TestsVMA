# Objectifs: 
Concevoir un fichier html unique, permettant de gérer un test VMA avec une classe
# Description des besoins de l’application : 
* Besoin d'avoir un bande son du test VMA
* Besoin de pouvoir relever les performances des élèves lors du test VMA : 
    - palier atteint
    - vitesse en km/h atteinte
    - temps de course
    - distance parcourue
* Le test VMA se caractérise par une course qui début à 7km/h, avec un changement de paliers toutes les 2mn, et dont la vitesse augmente de 1km/h. La piste pourra être entre 100m et 150m avec des plots tous les 50m. Un coup de sifflet sera donné tous les 50m. calcul à faire fonction de la vitesse du palier. L'élève qui a 2 retards consécutifs est éliminé.
* Besoin de pouvoir créer des 
# Comportement
* Je veux créer une bande sons, avec un coup de sifflet tous les 50m pour pouvoir réalsier un test léger boucher
* Je veux que le coup de sifflet soit entendable à l'extérieur (pas forcément dans un gymnase)
* Je veux que à chaque début de palier, le son annonce la vitesse en km/h
* Je veux avoir le choix d'une piste de 150m ou de 100m (ce qui modifiera les temps de passage dans la fiche créé pour les observateurs)
* Je veux pouvoir importer une liste d'élèves depuis un fichier google sheet qui comportera 4 onglets : 3ème1, 3ème2, 3ème3, 3ème4
    - Lors de cet import je veux conserver et afficher :
        - Nom Prénom
        - Classe
        - Sexe
* En face de chaque élève, je veux avoir la possibilité de choisir le groupe A ou B.Le groupe qui ne courera pas sera observateur à l'aide de la fiche des temps de passage créé. 
* je veux que le nombre d'élèves dans un groupe s'actualise au fur et à mesure qu'un élève est à ajouter
* je veux pouvoir choisir quel groupe commence à faire le test.
* Je veux pouvoir lancer un départ commun au groupe.
* Je veux pouvoir enregistrer les résultats individuels en cliquant sur l'élève, le test s'arrête pour lui et ses performances sont enregistrées (voir description de la perforamnce au dessus)
* Pour le résultat de la VMA : on considère que la vitesse du palier est atteinte si l'élève a couru plus de la moitié du palier. sinon, ajuster la vitesse  à 0.5km/h près.
* Lors du clic du dernier élève, la bande son s'arrêtera
* Je veux pouvoir mettre à jour un fichier google sheet connue avec les données saisies, et dont la mise à jour se fait dès l'ouverture du fichier. 
* Je veux un tableau récapitulatif des résultats de la classe avec leur VMA atteinte
* je veux créer une fiche pour qu'un élève observateur puisse valider le passage de son coureur à chaque coup de sifflet.
* Le tableau comportera pour chaque palier : la vitesse courue, le temps à faire pour parcourir 50m, le temps de passage à chaque 50m pour tous les paliers. Le temps se cumulera à chaque palier
* dans le tableau des temps de passage, je veux enlever le titre Temps cumulé
* Je veux que cette fiche pour l'observateur tienne sur une seule page lors de l'impression. réduire les marges d'impression si besoin.
* je veux pouvoir exporter les résultats au format excel. 
* Dans l'onglet résultats, je veux que les résultats soient affichés par ordre alphabétique.
* Dans l'onglet résultats, je veux pouvoir faire un tri dans chaque colonne
* Le dernier palier du test VMA est de 18km/h
* je veux pouvoir sélectionner la classe à importer et non pas toutes les classes forcément
* je veux garder la dernière version, la plus actuelle, que ce soit du PC ou de l'Ipad
* je veux pouvoir sauvegarder toutes les données (élèves, groupes, résultats) dans un fichier .json téléchargé sur l'appareil, et pouvoir les restaurer ensuite à partir de ce fichier

# Design
* Le titre de la page s'appelle : EPS Joliot Curie - Endurance
* la page doit comporter un onglet par classe
* Sur l'onglet général, je veux la liste des classes à importer, à partir du fichier google sheet avec la possibilité de les cocher.
* Je veux que chaque classe importée, soit 'lobjet d'un onglet propre à cette classe
* Je veux que dans chaque onglet de chaque, je puisse créer une nouvelle séance avec le choix de test que je veux faire
* Je veux que tous les tableaux aient des colonnes de couleurs différentes (sauf du vert, du marron)
* Je veux un design clair, moderne et attractif 
* Je veux que ce soit utilisable sur un écran d'ordinateur, ou tablette ou téléphone dont apple