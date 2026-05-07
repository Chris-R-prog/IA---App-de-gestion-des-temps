# ADR-008 — Écrans principaux de l’application

## Statut
Accepté

## Contexte
L’application Time Tracker App doit proposer plusieurs écrans simples pour permettre à l’utilisateur de suivre son temps, consulter ses anciennes sessions et configurer certains paramètres.

Le PRD prévoit notamment trois écrans principaux : Dashboard, Historique et Paramètres. Le Dashboard affiche le timer, les catégories, le graphique et les statistiques ; l’Historique affiche les anciennes sessions avec leurs durées et dates ; les Paramètres permettent de modifier le délai d’inactivité et de réinitialiser les données. :contentReference[oaicite:0]{index=0}

## Décision
Nous organiserons l’application autour de trois écrans principaux :

```txt
DashboardPage.jsx
HistoryPage.jsx
SettingsPage.jsx

Le Dashboard sera l’écran principal de travail.

Il affichera :

le timer principal ;
les catégories d’activité ;
le graphique de répartition ;
les statistiques de session.

L’écran Historique permettra de consulter les sessions terminées.

Il affichera :

les anciennes sessions ;
les durées totales ;
les dates de session ;
éventuellement le client et le projet associés.

L’écran Paramètres permettra de modifier les options simples de l’application.

Il permettra :

de modifier le délai d’inactivité ;
de réinitialiser les données utilisateur.
Justification

Cette organisation sépare clairement les usages principaux :

suivre une session en cours ;
consulter les sessions passées ;
configurer l’application.

Elle garde l’interface simple, lisible et cohérente avec l’objectif pédagogique du projet.

Le Dashboard reste centré sur l’action principale : mesurer le temps de travail en temps réel.

L’Historique permet de valoriser la persistance SQL.

Les Paramètres permettent de gérer l’inactivité sans complexifier le Dashboard.

## Conséquences

### Positives
Navigation claire.
Interface facile à présenter.
Séparation simple des responsabilités.
Dashboard moins surchargé.
Historique plus lisible.
Paramètres isolés du suivi temps réel.

### Négatives
Nécessite une page supplémentaire pour les paramètres.
Demande une navigation simple entre les écrans.
La réinitialisation des données doit être sécurisée pour éviter les suppressions accidentelles.

## Alternatives considérées

Tout mettre dans le Dashboard
Refusé, car cela rendrait l’interface trop chargée.

Ne pas créer d’écran Paramètres
Refusé, car le délai d’inactivité doit pouvoir être modifié par l’utilisateur.

Afficher l’historique directement sous le timer
Refusé pour garder le Dashboard concentré sur la session active.

## Règles d’implémentation

Créer une page DashboardPage.jsx.
Créer une page HistoryPage.jsx.
Créer une page SettingsPage.jsx.
Garder chaque page simple et lisible.
Utiliser Tailwind CSS pour une interface claire.
Protéger les écrans privés avec l’authentification JWT.
Charger l’historique depuis l’API SQL.
Stocker le délai d’inactivité côté utilisateur ou dans une configuration dédiée.
Demander confirmation avant toute réinitialisation de données.
Toujours filtrer les données par userId.

## Critères de validation

Le Dashboard affiche le timer principal.
Le Dashboard affiche les catégories.
Le Dashboard affiche les statistiques.
Le Dashboard affiche un graphique.
L’Historique affiche les anciennes sessions.
L’Historique affiche les durées.
L’Historique affiche les dates.
Les Paramètres permettent de modifier le délai d’inactivité.
Les Paramètres permettent de réinitialiser les données après confirmation.
L’interface reste claire sur desktop et mobile.