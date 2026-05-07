# Time Tracker App

Application web fullstack de suivi du temps de travail en temps réel.

Le projet permet de mesurer le temps passé sur différentes activités (développement, recherche web, communication, inactivité, etc.) afin d’analyser la productivité et estimer le coût de développement d’un projet. Il est possible de créer des clients et des projets pour renseigner les sessions.

---

# Fonctionnalités

## Authentification

* création de compte ;
* connexion utilisateur ;
* protection des routes privées avec JWT ;
* déconnexion.

## Gestion des clients et projets

* création de clients ;
* création de projets associés à un client ;
* suivi des sessions par projet.

## Suivi du temps en temps réel

* démarrage d’une session ;
* pause / reprise ;
* arrêt du timer ;
* affichage du temps en direct ;
* calcul du temps total.

## Catégories d’activité

L’utilisateur peut changer manuellement de catégorie pendant une session :

* Développement ;
* Web / Recherche ;
* Communication ;
* Inactivité ;
* Autre.

Chaque changement met à jour les statistiques de session.
Si l'utilisateur change un paramètre pendant que le chronomètre est en marche une alerte demande confirmation que l'utilisateur veut changer de session sauvegarde la session courante et en démarre une autre. Pour changer plusieurs paramètre il faut arrêter le chronomètre.

## Gestion de l’inactivité

L’application détecte l’absence d’interaction dans le navigateur.

Après un délai configurable :

* une alerte d’inactivité est affichée ;
* l’utilisateur peut passer en catégorie “Inactivité”.

Aucune surveillance système intrusive n’est utilisée. 

## Historique des sessions

* récupération des anciennes sessions depuis la base SQL ;
* affichage des durées ;
* affichage des dates ;
* statistiques par projet et catégorie.

---

# Stack technique

## Frontend

* React
* Vite
* Tailwind CSS

## Backend

* Node.js
* Express

## Base de données

* MySQL via XAMPP
* Drizzle ORM

## Authentification

* bcrypt
* JWT

Architecture définie dans les ADR du projet.

---

# Architecture du projet

```txt
time-tracker-app/
├── client/                 # Frontend React
├── server/                 # Backend Express
├── docs/
│   ├── PRD.md
│   └── ADR/
└── README.md
```

## Frontend

```txt
client/src/
├── components/
├── pages/
├── hooks/
├── services/
├── utils/
└── data/
```

## Backend

```txt
server/src/
├── db/
├── routes/
├── controllers/
├── services/
├── middlewares/
├── validators/
└── utils/
```

---

# Base de données

Tables principales :

```txt
users
clients
projects
categories
sessions
time_entries
```

Chaque session est liée :

* à un utilisateur ;
* à un client ;
* à un projet ;
* à plusieurs catégories d’activité.

Les durées sont stockées en secondes. 

---

# Fonctionnement global

```txt
Connexion utilisateur
        ↓
Création d’une session
        ↓
Démarrage du timer
        ↓
Choix manuel d’une catégorie
        ↓
Suivi du temps en temps réel
        ↓
Détection d’inactivité
        ↓
Arrêt de la session
        ↓
Sauvegarde SQL
        ↓
Historique + statistiques
```

Workflow défini dans le PRD. 

---

# Installation

## 1. Cloner le projet

```bash
git clone <url-du-repo>
cd time-tracker-app
```

---

## 2. Installer les dépendances

### Frontend

```bash
cd client
npm install
```

### Backend

```bash
cd ../server
npm install
```

---

# Configuration

## Variables d’environnement backend

Créer un fichier `.env` dans `server/`

```env
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=time_tracker

JWT_SECRET=your_secret_key
```

---

# Base de données

## Lancer XAMPP

Démarrer :

* Apache ;
* MySQL.

## Créer la base

Créer une base MySQL :

```sql
CREATE DATABASE time_tracker;
```

## Lancer les migrations / le schema

Selon votre configuration Drizzle ORM.

---

# Lancer le projet

## Backend

```bash
cd server
npm run dev
```

Backend disponible sur :

```txt
http://localhost:5000
```

## Frontend

```bash
cd client
npm run dev
```

Frontend disponible sur :

```txt
http://localhost:5173
```

---

# API REST

## Authentification

```txt
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

## Clients

```txt
GET    /api/clients
POST   /api/clients
PUT    /api/clients/:id
DELETE /api/clients/:id
```

## Projects

```txt
GET    /api/projects
POST   /api/projects
PUT    /api/projects/:id
DELETE /api/projects/:id
```

## Sessions

```txt
GET    /api/sessions
POST   /api/sessions
GET    /api/sessions/:id
PUT    /api/sessions/:id
DELETE /api/sessions/:id
```

---

# Sécurité

Le projet applique plusieurs règles :

* mots de passe hashés avec bcrypt ;
* authentification JWT ;
* filtrage des données par `userId` ;
* aucune exposition du `passwordHash` ;
* validation des données avec Zod.

Règles définies dans les ADR et conventions projet.

---

# Choix techniques

## Pourquoi React ?

React permet :

* une interface dynamique ;
* un timer temps réel ;
* une gestion claire des états ;
* une architecture modulaire.

## Pourquoi Express ?

Express permet :

* une API REST simple ;
* une structure backend claire ;
* une bonne séparation frontend/backend.

## Pourquoi MySQL ?

MySQL permet :

* la persistance des données ;
* l’historique des sessions ;
* les statistiques utilisateurs ;
* la sauvegarde durable des données.

---

# Limites de la V1

Cette version ne propose pas encore :

* export JSON ;
* mode sombre ;
* statistiques avancées ;
* application desktop ;
* détection système réelle ;
* synchronisation cloud.

## Statistiques et graphiques

* temps total ;
* temps par catégorie ;
* répartition visuelle du temps ;
* estimation de productivité.

Ces fonctionnalités sont prévues comme améliorations futures. 

---

# Améliorations possibles

* export CSV / JSON ;
* statistiques journalières ;
* graphiques avancés ;
* mode sombre ;
* synchronisation cloud ;
* application Electron ;
* détection automatique des applications utilisées.

---

# Objectif pédagogique

Ce projet a été conçu pour :

* apprendre une architecture fullstack moderne ;
* utiliser React + Express ;
* manipuler une base SQL ;
* gérer une authentification JWT ;
* organiser un projet avec ADR et PRD ;
* développer une application temps réel.

---

# Auteur

Projet réalisé dans le cadre d’un exercice de développement fullstack RI7-Aubagne.
