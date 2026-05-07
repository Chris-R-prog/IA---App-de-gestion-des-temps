# ADR-003 — Base de données SQL

## Statut
Accepté

## Contexte

L’application Time Tracker App ne doit plus stocker les données uniquement dans le navigateur.

Le PRD demande une base SQL pour stocker les utilisateurs, les sessions, les temps par catégorie, conserver l’historique et permettre la récupération des données après connexion. :contentReference[oaicite:0]{index=0}

La stack retenue prévoit MySQL via XAMPP avec Drizzle ORM. :contentReference[oaicite:1]{index=1}

## Décision

Nous utiliserons une base de données SQL avec **MySQL via XAMPP**.

Toutes les requêtes passeront par **Drizzle ORM**.

Les tables principales seront :

```txt
users
clients
projects
categories
sessions
time_entries

Structure prévue :

users
- id
- email
- passwordHash
- createdAt

clients
- id
- userId
- name
- hourlyRate
- createdAt

projects
- id
- userId
- clientId
- name
- description
- createdAt

categories
- id
- name
- color
- isSystem

sessions
- id
- userId
- clientId
- projectId
- title
- startedAt
- endedAt
- totalSeconds
- createdAt

time_entries
- id
- sessionId
- categoryId
- durationSeconds

Chaque session sera liée à un utilisateur.

Chaque entrée de temps sera liée à une session et à une catégorie.

Les catégories système seront créées en base :

Développement
Web / Recherche
Communication
Inactivité
Autre
Justification

Une base SQL est nécessaire pour conserver l’historique des sessions et retrouver les données après connexion.

MySQL via XAMPP est adapté au projet car il est simple à installer, connu, local et suffisant pour une V1 pédagogique.

Drizzle ORM permet de structurer les requêtes sans écrire directement du SQL partout dans le code.

Le modèle relationnel est cohérent avec les besoins du projet :

un utilisateur possède des clients ;
un client possède des projets ;
un projet possède des sessions ;
une session possède plusieurs temps par catégorie.

Cette structure permet aussi de calculer des statistiques utiles : temps total, temps par catégorie, temps par projet, temps par client et coût estimé.

## Conséquences

# Positives
Les données persistent après refresh.
L’utilisateur retrouve ses sessions après connexion.
L’historique peut être affiché facilement.
Les statistiques peuvent être calculées proprement.
Le modèle est compatible avec l’API REST et l’authentification JWT.

# Négatives
Il faut configurer une base MySQL locale.
Il faut maintenir un schéma de base de données.
Les relations entre tables doivent être correctement gérées.
Les requêtes doivent toujours filtrer les données par userId.
Alternatives considérées
localStorage uniquement

Refusé, car les données seraient limitées au navigateur et difficiles à récupérer après connexion.

Firebase / Supabase

Refusé pour la V1, car cela ajoute une dépendance externe et plus de configuration.

Fichier JSON local

Refusé, car ce n’est pas adapté à une application multi-utilisateur avec authentification.

## Règles d’implémentation
Utiliser MySQL via XAMPP.
Utiliser Drizzle ORM pour toutes les requêtes.
Définir le schéma dans server/src/db/schema.js.
Ne jamais retourner passwordHash côté API.
Toujours filtrer les données privées par userId.
Associer chaque session à un utilisateur.
Associer chaque projet à un client.
Associer chaque entrée de temps à une session et une catégorie.
Stocker les durées en secondes.
Créer les catégories système au démarrage ou via un seed.
Ne pas utiliser localStorage comme stockage principal des sessions.
Critères de validation
Un utilisateur peut être enregistré en base.
Une session terminée est sauvegardée en base.
Les temps par catégorie sont sauvegardés dans time_entries.
L’historique des sessions est récupéré depuis SQL.
Les sessions affichées appartiennent uniquement à l’utilisateur connecté.
Les données sont encore disponibles après refresh et reconnexion.
Les statistiques utilisent les données SQL.