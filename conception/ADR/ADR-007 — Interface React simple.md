# ADR-007 — Interface React simple

## Statut
Accepté

## Contexte

L’application Time Tracker App doit proposer une interface claire, simple et facile à utiliser.

Le PRD demande quatre écrans principaux : page de connexion, page d’inscription, dashboard et historique des sessions. Le dashboard doit afficher le nom du projet, le timer principal, les boutons start / pause / stop, le choix de catégorie, les statistiques et un graphique. :contentReference[oaicite:0]{index=0}

Le projet utilise React + Vite + Tailwind côté frontend. :contentReference[oaicite:1]{index=1}

## Décision

Nous développerons une interface frontend avec **React + Vite + Tailwind CSS**.

L’application sera organisée autour des pages suivantes :

```txt
LoginPage.jsx
RegisterPage.jsx
DashboardPage.jsx
HistoryPage.jsx

Le dashboard regroupera les composants principaux :

SessionForm.jsx
TimerControls.jsx
CategorySelector.jsx
TimeSummary.jsx
ActivityChart.jsx

La logique métier sera séparée de l’interface dans des hooks dédiés :

useAuth.js
useTimer.js
useInactivity.js

L’interface utilisera Tailwind CSS pour garder un design :

clair ;
responsive ;
lisible ;
moderne ;
simple à présenter.
Justification

React est adapté au projet car l’application nécessite une interface dynamique : timer en temps réel, changement de catégorie, mise à jour des statistiques et affichage d’un graphique.

Vite permet de démarrer rapidement le projet frontend.

Tailwind CSS permet de créer une interface propre sans ajouter de bibliothèque UI complexe.

La séparation entre pages, composants, hooks et services permet de garder un code lisible et maintenable.

## Conséquences
### Positives

Interface simple à comprendre.
Bonne séparation entre logique et affichage.
Dashboard clair pour l’utilisateur.
Compatible avec le timer temps réel.
Compatible avec les statistiques et graphiques.
Facile à modifier pendant le développement.

### Négatives

Il faut maintenir plusieurs composants frontend.
La lisibilité dépend du bon découpage des composants.
Une interface trop chargée pourrait nuire à la simplicité du projet.

## Alternatives considérées
HTML/CSS/JavaScript sans React
Refusé, car le timer, les états utilisateur et les composants dynamiques seraient plus difficiles à maintenir.

Bibliothèque UI complète
Refusée pour la V1, car elle ajouterait une dépendance inutile et pourrait rendre le projet trop complexe.

Interface très avancée
Refusée pour la V1, car le PRD impose une interface simple et pédagogique.

## Règles d’implémentation

Utiliser React avec Vite.
Utiliser Tailwind CSS pour le design.
Créer un composant par responsabilité.
Garder les composants simples et lisibles.
Utiliser des noms de composants en PascalCase.
Placer les composants dans client/src/components.
Placer les pages dans client/src/pages.
Placer les hooks dans client/src/hooks.
Ne pas ajouter d’animations complexes.
Ne pas ajouter de design trop chargé.
L’interface doit rester lisible sur desktop et mobile.

## Critères de validation

La page de connexion est disponible.
La page d’inscription est disponible.
Le dashboard affiche le projet actif.
Le dashboard affiche le timer principal.
Les boutons Start, Pause et Stop fonctionnent.
L’utilisateur peut choisir une catégorie.
Les statistiques sont visibles.
Le graphique est visible.
L’historique affiche les anciennes sessions.
L’interface reste claire et lisible.