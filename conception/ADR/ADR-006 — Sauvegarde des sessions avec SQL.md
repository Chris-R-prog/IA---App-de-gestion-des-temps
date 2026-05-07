# ADR-006 — Sauvegarde des sessions avec SQL

## Statut
Accepté

## Contexte

L'application Time Tracker App doit remplacer le stockage principal en `localStorage` par une sauvegarde en base SQL.

Le PRD demande que l'application puisse :
- sauvegarder une session terminée ;
- sauvegarder les durées par catégorie ;
- récupérer l'historique depuis la base ;
- relier chaque donnée à l'utilisateur connecté. :contentReference[oaicite:0]{index=0}

La stack retenue utilise Node.js, Express, MySQL via XAMPP, Drizzle ORM, bcrypt et JWT. :contentReference[oaicite:1]{index=1}

## Décision

Nous sauvegarderons les sessions terminées dans une base SQL MySQL via XAMPP.

La sauvegarde se fera uniquement à l'arrêt d'une session.

Le frontend enverra au backend les données suivantes :

```txt
title
clientId
projectId
startedAt
endedAt
totalSeconds
timeEntries

Chaque timeEntry contiendra :

categoryId
durationSeconds

Le backend enregistrera les données dans les tables :

sessions
time_entries

Chaque session sera associée à l'utilisateur connecté via userId.

Les routes concernées seront :

POST /api/sessions
GET  /api/sessions
GET  /api/sessions/:id

Toutes les requêtes passeront par Drizzle ORM.

## Justification

La base SQL permet de conserver les sessions après refresh, fermeture du navigateur ou reconnexion.

Cette approche respecte le PRD, qui demande une persistance durable et la récupération de l'historique depuis la base.

La sauvegarde uniquement à l'arrêt évite d'écrire en base toutes les secondes, ce qui garde l'application simple et performante.

L'association par userId garantit que chaque utilisateur ne voit que ses propres sessions.

## Conséquences

### Positives
Les données persistent après refresh.
L'historique peut être récupéré depuis SQL.
Les statistiques peuvent être calculées à partir des données réelles.
Les sessions sont reliées à l'utilisateur connecté.
Le fonctionnement reste simple pour une V1.

### Négatives
Une session en cours peut être perdue si le navigateur se ferme avant l'arrêt.
Le backend doit valider correctement les données reçues.
Les requêtes doivent toujours filtrer par userId.

## Alternatives considérées

localStorage comme stockage principal
Refusé, car les données resteraient limitées au navigateur et ne seraient pas fiables après connexion sur un autre appareil.

Sauvegarde en base toutes les secondes
Refusée, car elle ajouterait trop d'écritures SQL pour une V1 simple.

Firebase ou Supabase
Refusé pour la V1, car le projet utilise MySQL via XAMPP et Drizzle ORM.

## Règles d'implémentation
Sauvegarder une session uniquement lorsqu'elle est arrêtée.
Stocker les durées en secondes.
Créer une ligne dans sessions.
Créer une ou plusieurs lignes dans time_entries.
Associer la session à req.userId.
Ne jamais accepter un userId envoyé par le frontend.
Utiliser Drizzle ORM pour toutes les requêtes SQL.
Protéger les routes avec le middleware JWT.
Valider les données avec Zod.
Toujours filtrer les sessions par userId.
Ne pas utiliser localStorage comme stockage principal.
Critères de validation
Une session terminée est sauvegardée en base SQL.
Les durées par catégorie sont sauvegardées dans time_entries.
L'historique est récupéré depuis la base SQL.
L'utilisateur connecté voit uniquement ses propres sessions.
Les données restent disponibles après refresh.
Les statistiques utilisent les données sauvegardées.
Aucune session d'un autre utilisateur n'est accessible.