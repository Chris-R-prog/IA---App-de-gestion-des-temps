# ADR-004 — Suivi manuel des catégories

## Statut
Accepté

## Contexte

L’application Time Tracker App doit permettre à l’utilisateur de suivre le temps passé sur différentes activités pendant une session de travail. Le PRD précise que l’utilisateur choisit lui-même son activité actuelle parmi plusieurs catégories fixes : Développement, Web / Recherche, Communication, Inactivité et Autre. 
Le système doit permettre :

de sélectionner une catégorie active ;
de changer de catégorie pendant une session ;
d’additionner le temps dans la bonne catégorie ;
d’afficher le temps passé par catégorie. 

Le projet utilise React côté frontend, Node.js + Express côté backend et une base SQL avec Drizzle ORM. 
Décision
Nous utiliserons un système de suivi manuel des catégories.
L’utilisateur sélectionnera explicitement la catégorie active pendant sa session de travail depuis l’interface React.
Les catégories de base seront des catégories système fixes :
DéveloppementWeb / RechercheCommunicationInactivitéAutre
Chaque changement de catégorie créera ou mettra à jour une entrée de temps (time_entry) associée à la session active.
Le frontend conservera :

la catégorie actuellement active ;
l’heure du dernier changement ;
le temps accumulé par catégorie.

Le backend sauvegardera les durées cumulées par catégorie dans la table :
time_entries- id- sessionId- categoryId- durationSeconds
Les statistiques et graphiques utiliseront ces données pour afficher la répartition du temps.
Justification
Le suivi manuel est :

simple à implémenter ;
cohérent avec la V1 définie dans le PRD ;
pédagogique ;
non intrusif pour l’utilisateur.

Cette approche évite :
la surveillance système ;
l’analyse automatique des applications ouvertes ;
les permissions complexes liées au système d’exploitation.
Elle respecte également les contraintes projet :
simplicité UI prioritaire ;
aucune surveillance intrusive ;
architecture claire et maintenable. 
Le découpage par catégories permet aussi :
d’alimenter les statistiques ;
d’afficher les graphiques de répartition ;
d’estimer le coût de développement par client ou projet. 

## Conséquences
### Positives

Implémentation simple et fiable.
Contrôle total laissé à l’utilisateur.
Compatible avec les statistiques et graphiques.
Fonctionne entièrement dans le navigateur.
Facile à maintenir et à tester.

### Négatives

L’utilisateur peut oublier de changer de catégorie.
Les statistiques dépendent de la rigueur utilisateur.
Pas de détection automatique réelle des activités.

## Alternatives considérées
Détection automatique des applications
Refusée pour la V1.
Cette solution nécessiterait :

Electron ;
des APIs système ;
des permissions avancées ;
une logique beaucoup plus complexe.
Le PRD précise que cette piste est réservée aux évolutions futures. 
Catégories totalement personnalisables

Refusées pour la V1 afin de :
garder une interface simple ;
éviter une complexité supplémentaire ;
conserver des statistiques homogènes.

Les catégories resteront donc fixes côté système dans un premier temps.
Règles d’implémentation

Les catégories système sont chargées depuis src/data/categories.js.

Le composant CategorySelector.jsx gère le changement de catégorie.

Le hook useTimer met à jour le temps accumulé.

Chaque changement de catégorie met fin au compteur précédent.

Le temps est calculé à la seconde.

Les données sont sauvegardées via l’API REST.

Toutes les données sont filtrées par userId.

Les statistiques utilisent uniquement les données persistées.

## Critères de validation

L’utilisateur peut sélectionner une catégorie active.
L’utilisateur peut changer de catégorie pendant une session.
Le temps continue correctement après changement de catégorie.
Les temps par catégorie sont corrects.
Les données persistent après rafraîchissement.
Les statistiques affichent les bonnes durées.
Le graphique de répartition reflète correctement les données enregistrées.

## Références :

PRD — section 6.4 Suivi manuel des catégories 
Architecture projet 
Règles générales et conventions 

