# Time Tracker App — PRD (Product Requirements Document)

## 1. Présentation du projet

### Nom du projet

**Time Tracker App**

### Objectif

Application web fullstack permettant de suivre le temps de travail et de sauvegarder les sessions utilisateur en base de données.

L’application doit permettre à un utilisateur de :

* suivre son temps de travail ;
* catégoriser ses activités ;
* visualiser la répartition de son temps ;
* Gérer partiellement l'inactivité ;
* conserver les données des sessions.

Le projet doit rester :

* simple ;
* pédagogique ;
* fonctionnel ;
* facilement présentable.

---

# 2. Problème à résoudre

Lors d’un travail sur un projet, il est difficile d’estimer précisément :

* le temps réellement passé à coder ;
* le temps consacré à la recherche web ;
* le temps utilisé pour la communication ;
* le temps perdu en inactivité et le quantifier sans géner l'utilisateur.

L’objectif est donc de fournir une application simple permettant de visualiser cette répartition du temps.

---

# 3. Utilisateurs cibles

L’application vise principalement :

* les étudiants ;
* les développeurs juniors ;
* les freelances ;
* les utilisateurs souhaitant analyser leur temps de travail.

---

# 4. Objectifs fonctionnels

L’application doit permettre de :

## Objectifs principaux

* créer une session de travail ;
* nommer un projet ;
* lancer un timer ;
* mettre le timer en pause ;
* arrêter une session ;
* sélectionner une catégorie d’activité ;
* suivre le temps total ;
* suivre le temps par catégorie ;
* détecter simplement l’inactivité dans la V1;
* sauvegarder les données ;
* afficher une synthèse visuelle simple.

## Objectifs secondaires

* afficher un historique des sessions ;
* afficher des statistiques ;
* exporter les données ;
* ajouter un mode sombre ;
* proposer des graphiques avancés.

---

# 5. Périmètre du projet

## Inclus dans la V1
* backend ;
* authentification ;
* base de données sql;
* suivi manuel des catégories ;
* timer temps réel ;
* sauvegarde avec SQL ;
* interface React simple ;
* graphique de répartition ;
* catégories fixes système.
* gestion basique de l’inactivité.

## Hors périmètre V1
- export des sessions en JSON ;
- graphique plus avancé ;
- détection automatique d'activité via une application desktop ;
- statistiques par jour ;
- mode sombre.

---

# 6. Fonctionnalités détaillées

## 6.1. Backend

L’application doit posséder une API backend permettant de gérer les données.

### Fonctionnalités
- recevoir les données envoyées par le frontend ;
- créer une session de travail ;
- enregistrer les temps par catégorie ;
- récupérer l’historique des sessions ;
- mettre à jour une session ;
- supprimer une session si nécessaire.

### Exemple de routes API

```txt
GET /api/sessions
POST /api/sessions
GET /api/sessions/:id
PUT /api/sessions/:id
DELETE /api/sessions/:id

## 6.2. Authentification

L’utilisateur doit pouvoir accéder à ses propres données.

Fonctionnalités
créer un compte ;
se connecter ;
se déconnecter ;
protéger les routes privées ;
associer chaque session à un utilisateur.
Version simple
email ;
mot de passe ;
token.

## 6.3. Base de données SQL

Les données ne sont plus stockées uniquement dans le navigateur.

Fonctionnalités
stocker les utilisateurs ;
stocker les sessions ;
stocker les temps par catégorie ;
conserver l’historique ;
permettre la récupération des données après connexion.
Tables possibles
users
sessions
categories
time_entries

## 6.4. Suivi manuel des catégories

L’utilisateur choisit lui-même son activité actuelle.

Catégories de base
Développement ;
Web / Recherche ;
Communication ;
Inactivité ;
Autre.
Fonctionnalités
sélectionner une catégorie active ;
changer de catégorie pendant une session ;
additionner le temps dans la bonne catégorie ;
afficher le temps passé par catégorie.

## 6.5. Timer temps réel

Le timer mesure la durée de la session active.

Fonctionnalités
démarrer le timer ;
mettre en pause ;
reprendre ;
arrêter ;
afficher le temps total en direct ;
mettre à jour le temps chaque seconde.

## 6.6. Sauvegarde avec SQL

À la place du localStorage, l’application sauvegarde les données en base SQL.

Fonctionnalités
sauvegarder une session terminée ;
sauvegarder les durées par catégorie ;
récupérer l’historique depuis la base ;
relier chaque donnée à l’utilisateur connecté.

## 6.7. Interface React simple

Le frontend doit rester clair et facile à utiliser.

Écrans principaux
page de connexion ;
page d’inscription ;
dashboard ;
historique des sessions.
Le dashboard affiche
nom du projet ;
timer principal ;
boutons start / pause / stop ;
choix de catégorie ;
statistiques ;
graphique.

## 6.8. Graphique de répartition

L’application doit afficher visuellement la répartition du temps.

Fonctionnalités
afficher le temps par catégorie ;
utiliser un graphique circulaire ou en barres ;
mettre à jour les données après chaque session ;
rendre les statistiques faciles à comprendre.
Exemple
Développement : 1h20
Web : 30 min
Communication : 15 min
Inactivité : 10 min

## 6.9. Gestion basique de l’inactivité

En V1, l’application ne bascule pas automatiquement en inactivité. Elle détecte uniquement l’absence d’interaction dans le navigateur et propose à l’utilisateur de confirmer le passage en catégorie “Inactivité”. L’utilisateur garde toujours le contrôle de la catégorie active.

Fonctionnement
écouter les événements souris/clavier ;
si aucune interaction pendant 60 secondes, passer en mode inactif ;
enregistrer ce temps dans la catégorie “Inactivité” ;
revenir à la catégorie précédente quand l’utilisateur interagit.
Limites
cela détecte uniquement l’inactivité dans le navigateur, pas sur tout l’ordinateur.

## 7. Workflow global de l’application
Utilisateur
↓
Connexion / inscription
↓
Création d’une session
↓
Démarrage du timer
↓
Choix manuel d’une catégorie
↓
Suivi temps réel
↓
Détection inactivité
↓
Arrêt session
↓
Sauvegarde SQL
↓
Affichage historique + graphique

## 8. Écrans principaux

### Dashboard

Affiche :

* timer principal ;
* catégories ;
* graphique ;
* statistiques.

### Historique

Affiche :

* anciennes sessions ;
* durées ;
* dates.

### Paramètres

Permet :

* modifier délai d’inactivité ;
* réinitialiser les données.

---

## 9. Critères de réussite

Le projet sera considéré comme réussi si :

* le timer fonctionne correctement ;
* les catégories sont suivies ;
* les données persistent ;
* l’interface est claire ;
* le projet démarre sans erreur ;
* le dépôt GitHub est propre et documenté.

---

## 10. Limites connues

## Détection automatique limitée

La V1 ne propose pas encore de synchronisation cloud avancée ni d’application desktop.


---

## 11. Pistes d’amélioration

## Détection automatique des applications

Possibilité future :

* Electron ;
* API système ;
* récupération fenêtre active.

## Synchronisation cloud

Ajout possible :

* Firebase ;
* Supabase ;

## Comptes utilisateurs

Authentification et synchronisation multi-appareils.

## Notifications

Alertes de pause ou rappel d’activité.

---

# 12. Livrables attendus

Le projet final doit contenir :

* le code source ;
* les ADR ;
* le README ;
* le PRD ;
* le dépôt GitHub ;
* une application fonctionnelle localement.

# 13. Contraintes
- responsive desktop minimum ;
- temps réel précis à la seconde ;
- persistance après refresh ;
- simplicité UI prioritaire.
