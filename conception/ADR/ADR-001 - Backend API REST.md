# ADR-001 — Backend API REST

## Statut
Accepté

## Contexte

L’application Time Tracker App doit disposer d’un backend pour recevoir les données du frontend, créer des sessions de travail, enregistrer les temps par catégorie, récupérer l’historique, modifier ou supprimer une session. Le PRD prévoit notamment les routes `GET /api/sessions`, `POST /api/sessions`, `GET /api/sessions/:id`, `PUT /api/sessions/:id` et `DELETE /api/sessions/:id`. :contentReference[oaicite:0]{index=0}

Le projet utilise une stack simple : Node.js, Express, MySQL via XAMPP, Drizzle ORM, bcrypt et JWT. :contentReference[oaicite:1]{index=1}

## Décision

Nous utiliserons un backend **Node.js + Express** exposant une **API REST**.

Les routes principales liées aux sessions seront :

```txt
GET    /api/sessions
POST   /api/sessions
GET    /api/sessions/:id
PUT    /api/sessions/:id
DELETE /api/sessions/:id

L’API sera organisée par responsabilité :

server/src/
├── app.js
├── server.js
├── db/
├── routes/
├── controllers/
├── services/
├── middlewares/
├── validators/
└── utils/

Les routes seront protégées par JWT lorsque les données sont liées à un utilisateur.

Toutes les requêtes SQL passeront par Drizzle ORM.

Justification

Express est adapté au projet car il est simple, rapide à mettre en place et suffisant pour exposer une API REST pédagogique.

Une API REST est cohérente avec les besoins du frontend React : créer, lire, modifier et supprimer des sessions.

L’utilisation de Drizzle ORM permet de garder des requêtes SQL structurées sans écrire directement du SQL partout dans le code.

Le filtrage par userId est obligatoire afin qu’un utilisateur ne puisse accéder qu’à ses propres sessions. Les règles projet imposent aussi de ne jamais retourner passwordHash, d’utiliser JWT sans données sensibles et bcrypt pour les mots de passe.

Conséquences
Positives
Architecture simple à comprendre.
API facilement testable avec Postman ou Thunder Client.
Bonne séparation entre routes, controllers, services et base de données.
Compatible avec l’authentification JWT.
Compatible avec l’historique et les statistiques.
Négatives
Nécessite de maintenir une couche backend séparée du frontend.
Demande une gestion rigoureuse des erreurs API.
Les routes doivent toujours vérifier le userId.
Alternatives considérées
Backend Symfony

Symfony est robuste, mais plus lourd pour ce projet court et pédagogique.

Backend sans API, stockage local uniquement

Refusé, car le PRD demande une sauvegarde SQL et une récupération des données après connexion.

API GraphQL

Refusée, car elle ajouterait de la complexité inutile pour une V1 simple.

Règles d’implémentation
Utiliser Express pour les routes.
Utiliser Zod pour valider les données reçues.
Utiliser Drizzle ORM pour toutes les requêtes SQL.
Protéger les routes privées avec un middleware JWT.
Toujours filtrer les sessions par userId.
Ne jamais exposer passwordHash.
Retourner des erreurs claires et typées.
Ne pas ajouter de dépendance inutile.
Critères de validation
GET /api/sessions retourne uniquement les sessions de l’utilisateur connecté.
POST /api/sessions crée une session avec ses temps par catégorie.
GET /api/sessions/:id retourne une session existante appartenant à l’utilisateur.
PUT /api/sessions/:id met à jour une session appartenant à l’utilisateur.
DELETE /api/sessions/:id supprime uniquement une session appartenant à l’utilisateur.
Les erreurs 400, 401, 403 et 404 sont gérées proprement.