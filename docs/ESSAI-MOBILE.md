# Organiser un essai du LusoFlow sur téléphone

**Version à vérifier · 3.6.0-rc.1** — [Fiche interactive](essai-mobile.html)

Cette fiche accompagne une séance d’environ quinze minutes. Elle est indépendante de l’application. Télécharge le fichier HTML et ouvre-le dans un navigateur ou utilise la copie servie par le site d’essai. Sur GitHub, l’onglet Code affiche uniquement le code source.

## Préparer la séance

Utilise une origine de test distincte de la version publique. La personne qui mène l’essai vérifie la version dans **Profil**, puis prépare un environnement vierge pour chaque nouvelle personne. N’efface jamais le profil habituel d’un élève. Le site public en 3.5.0 permet uniquement d’observer le point de départ.

Pour un contrôle local, lance cette commande depuis le répertoire de la branche d’essai.

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Sur la même machine, ouvre [le cours](http://127.0.0.1:8765/) et [la fiche](http://127.0.0.1:8765/docs/essai-mobile.html). Sur téléphone, utilise un site de test HTTPS de confiance qui sert cette même révision. L’adresse locale d’un autre ordinateur ne désigne pas le téléphone. Une page ouverte directement en tant que fichier ne suffit pas pour tester l’installation du cours hors connexion.

Demande son accord à la personne avant de prendre des notes. Propose-lui de conserver ses réglages habituels et de choisir un pseudo. Elle peut arrêter, sauter une tâche ou refuser le micro sans justification. N’enregistre pas la séance. Ne collecte ni nom, ni identifiant de l’appareil, ni sauvegarde, ni capture contenant des données personnelles.

## Laisser la personne essayer

Lis cette consigne puis présente les tâches une par une. Ne montre pas le chemin d’avance.

> J’aimerais savoir ce que l’application te permet de faire facilement et ce qui te freine. Dis-moi ce que tu cherches si tu en as envie. Tu peux demander de l’aide ou arrêter quand tu veux.

| Tâche | Ce que la personne essaie de faire | Ce que tu observes |
| --- | --- | --- |
| 1 | Commencer en connaissant seulement « olá » | Le choix Pré-A1 et le test facultatif sont-ils compris ? |
| 2 | Trouver « agua », chercher « zzzzzzzz » puis corriger | Résultats pour « água », état vide, effacement et retour du curseur |
| 3 | Écouter la deuxième expression | Le bouton annonce-t-il la bonne phrase ? L’audio correspond-il au texte ? |
| 4 | Changer de page en bas de la liste et retrouver la recherche | Titre atteint après le changement, position du clavier et retour à la recherche |
| 5 | Agrandir le texte, tourner le téléphone et saisir une recherche | Visibilité du champ et des commandes avec le clavier ouvert, texte coupé ou chevauché |
| 6 | Refuser le micro ou essayer puis effacer une prise | Possibilité de continuer, arrêt du voyant du micro, disparition du lecteur et retour du focus |
| 7 | Comprendre une correction puis consulter son bilan | Ordre des annonces, bouton pour continuer, XP et missions compréhensibles |
| 8 | Reprendre une leçon sans réseau | Même question à reprendre et même nombre de points avant la fin de la séance |

Pour la dernière tâche, charge d’abord le cours en ligne, recharge-le une fois et ouvre une leçon. Après une première réponse, quitte le quiz, relève les XP et coupe le réseau si la personne le souhaite. Recharge **le cours**, garde la fiche ouverte et reprends la leçon. Rétablis ensuite la connexion. Les extraits de secours jamais téléchargés peuvent rester indisponibles hors connexion.

## Comparer les observations

Essaie de couvrir Android avec Chrome et TalkBack, puis iPhone avec Safari et VoiceOver, auprès de personnes qui utilisent ces lecteurs au quotidien. Prévois aussi une séance tactile sans lecteur. Si une personne parle le portugais d’Angola, demande-lui d’identifier une tournure qui lui semble naturelle ou inhabituelle. Sépare cette observation de son avis sur la voix de synthèse pt-PT.

Pour chaque essai, note la version du cours, la famille du navigateur, le système et les réglages pertinents. Classe chaque tâche dans **Sans aide**, **Avec aide**, **Bloqué** ou **Non essayé**. Calcule les réussites autonomes uniquement parmi les essais effectués. Ne transforme pas une tâche non essayée en réussite. Interroge la personne sur le moment le plus difficile et sur ce qu’elle aurait voulu voir ou entendre.

La fiche produit un texte à relire. Seule une action volontaire permet de le télécharger. Si la personne accepte de partager le résultat, conserve uniquement les observations nécessaires et anonymisées. Le bouton de réinitialisation n’efface pas les fichiers déjà téléchargés.

| Version et environnement | Tâche | Résultat | Attendu et constat | Aide apportée | À refaire après correction |
| --- | --- | --- | --- | --- | --- |
| À compléter lors d’une séance réelle | | | | | |

En cas de perte de progression, de micro qui reste actif ou de blocage du parcours principal, suspends la publication et reproduis le problème avec un profil fictif. Vérifie ensuite la correction sur la configuration concernée avant de clôturer l’incident.
