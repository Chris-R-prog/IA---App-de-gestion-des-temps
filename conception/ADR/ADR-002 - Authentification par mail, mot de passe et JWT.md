# ADR-002 — Authentification par email, mot de passe et JWT

## Statut
Accepté

## Contexte

L’application Time Tracker App doit permettre à chaque utilisateur d’accéder uniquement à ses propres données.

Le PRD demande une authentification simple avec :
- création de compte ;
- connexion ;
- déconnexion ;
- protection des routes privées ;
- association de chaque session à un utilisateur ;
- email, mot de passe et token. :contentReference[oaicite:0]{index=0}

Le projet utilise une stack Node.js, Express, MySQL via XAMPP, Drizzle ORM, bcrypt et JWT. :contentReference[oaicite:1]{index=1}

## Décision

Nous utiliserons une authentification basée sur :

- email ;
- mot de passe hashé avec bcrypt ;
- token JWT ;
- middleware Express pour protéger les routes privées.

Les routes d’authentification seront :

```txt
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me

La déconnexion sera gérée côté frontend en supprimant le token stocké localement.

Le JWT contiendra uniquement des informations non sensibles, comme l’identifiant utilisateur.

Les routes privées utiliseront un middleware authMiddleware qui :

vérifie la présence du token ;
valide le token JWT ;
récupère l’identifiant utilisateur ;
ajoute userId à la requête.

Toutes les données liées à un utilisateur seront filtrées par userId.

Justification

Cette solution est simple, pédagogique et adaptée à une V1.

bcrypt permet de ne jamais stocker les mots de passe en clair.

JWT permet au frontend React d’authentifier facilement ses appels API.

Le filtrage par userId garantit qu’un utilisateur ne peut accéder qu’à ses clients, projets, sessions et statistiques.

Cette approche est cohérente avec l’API REST déjà retenue dans l’ADR-001.

## Conséquences
### Positives
Authentification simple à comprendre.
Compatible avec React et Express.
Protection claire des routes privées.
Pas de session serveur à maintenir.
Chaque session de travail peut être associée à un utilisateur.
## Négatives
Le frontend doit gérer correctement le stockage et la suppression du token.
Un token volé peut être utilisé jusqu’à son expiration.
Il faut vérifier systématiquement le userId dans les requêtes privées.

## Alternatives considérées
Session serveur classique

Refusée, car elle ajoute une gestion de session côté serveur moins utile pour cette V1.

Authentification OAuth

Refusée, car elle complexifie inutilement le projet.

Pas d’authentification

Refusée, car le PRD exige que chaque utilisateur accède uniquement à ses propres données.

## Règles d’implémentation
Hasher les mots de passe avec bcrypt.
Ne jamais stocker de mot de passe en clair.
Ne jamais retourner passwordHash côté API.
Générer un JWT à la connexion.
Ne pas mettre de données sensibles dans le JWT.
Protéger les routes privées avec un middleware.
Toujours filtrer les données par userId.
Valider les données reçues avec Zod.
Retourner des erreurs claires : 400, 401, 403, 404.
Critères de validation
Un utilisateur peut créer un compte.
Un utilisateur peut se connecter avec email et mot de passe.
Un token JWT est retourné après connexion.
Un utilisateur connecté peut accéder à /api/auth/me.
Un utilisateur non connecté ne peut pas accéder aux routes privées.
Les sessions retournées appartiennent uniquement à l’utilisateur connecté.
Le champ passwordHash n’est jamais retourné par l’API.
La déconnexion supprime le token côté frontend.