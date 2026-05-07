# ADR-005 — Timer temps réel

## Statut
Accepté

## Contexte

L’application Time Tracker App doit mesurer la durée d’une session active en temps réel.

Le PRD demande que le timer permette de :
- démarrer le timer ;
- mettre en pause ;
- reprendre ;
- arrêter ;
- afficher le temps total en direct ;
- mettre à jour le temps chaque seconde. :contentReference[oaicite:0]{index=0}

Le timer est central dans l’application, car il alimente :
- le temps total de session ;
- les temps par catégorie ;
- les statistiques ;
- la sauvegarde SQL des sessions terminées.

## Décision

Nous implémenterons le timer côté frontend avec React.

La logique sera isolée dans un hook dédié :

```txt
client/src/hooks/useTimer.js

Le hook gérera les états principaux :

isRunning
isPaused
elapsedSeconds
startedAt
pausedAt

Le timer sera mis à jour toutes les secondes avec setInterval.

Les actions disponibles seront :

startTimer()
pauseTimer()
resumeTimer()
stopTimer()
resetTimer()

Le composant TimerControls.jsx affichera les boutons :

Start
Pause
Resume
Stop

Le temps sera stocké et manipulé en secondes.

L’affichage lisible sera géré par un utilitaire :

client/src/utils/formatTime.js

Exemple :

3661 secondes → 01:01:01

À l’arrêt de la session, le frontend enverra au backend :

totalSeconds
timeEntries
startedAt
endedAt
Justification

Un timer côté frontend est adapté car l’utilisateur doit voir le temps évoluer en direct sans attendre de réponse serveur.

React permet de mettre à jour l’interface facilement à chaque seconde.

Isoler la logique dans un hook useTimer permet de garder les composants simples et lisibles, conformément aux règles du projet.

Stocker les durées en secondes simplifie :

les calculs ;
la sauvegarde SQL ;
les statistiques ;
l’affichage par catégorie.
Conséquences
Positives
Interface réactive.
Timer simple à comprendre.
Logique réutilisable.
Compatible avec le suivi par catégorie.
Compatible avec la sauvegarde SQL.
Facile à tester.
Négatives
Le timer dépend du navigateur.
Un refresh peut interrompre une session si aucun mécanisme de restauration n’est prévu.
setInterval peut être légèrement décalé si l’onglet est inactif.

## Alternatives considérées
Timer calculé uniquement côté backend
Refusé pour la V1.
Cela aurait nécessité des appels API fréquents ou une logique serveur plus complexe.

WebSocket
Refusé pour la V1.
Le besoin ne justifie pas une connexion temps réel permanente.

localStorage comme stockage principal
Refusé.
Le PRD demande une persistance SQL. Le localStorage peut éventuellement aider à restaurer une session en cours, mais ne doit pas devenir le stockage principal.

## Règles d’implémentation
Utiliser un hook useTimer.
Mettre à jour l’affichage chaque seconde.
Stocker les durées en secondes.
Ne pas sauvegarder chaque seconde en base SQL.
Sauvegarder la session uniquement à l’arrêt.
Nettoyer le setInterval dans useEffect.
Séparer logique timer et interface.
Garder TimerControls.jsx simple.
Utiliser formatTime.js pour l’affichage.
Vérifier que pause et reprise ne doublent pas le temps compté.
Critères de validation
Le timer démarre correctement.
Le temps affiché augmente chaque seconde.
Le timer peut être mis en pause.
Le timer ne continue pas pendant la pause.
Le timer peut reprendre après une pause.
Le timer peut être arrêté.
Le temps total final est correct.
Le temps total est sauvegardé en base SQL.
Les temps par catégorie restent cohérents avec le timer principal.
Aucun intervalle ne continue après l’arrêt du timer.