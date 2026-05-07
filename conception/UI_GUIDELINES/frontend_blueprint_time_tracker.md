# Time Tracker App — Frontend Blueprint V2

## 1. Objectif du document

Ce document sert de référence frontend pour générer une interface React/Vite/Tailwind propre, cohérente et maintenable à partir des exports Stitch, du PRD et des ADR du projet.

L’objectif est de transformer les maquettes actuelles en spécification exploitable par Cursor : composants, layouts, états, interactions, responsive, design system et règles d’implémentation.

---

## 2. Positionnement produit

Time Tracker App n’est pas seulement un chronomètre.

C’est un outil de productivité orienté suivi du temps, pilotage de sessions, analyse de répartition et estimation du coût de développement.

L’interface doit donc mettre en avant :

- la session active ;
- le client ;
- le projet ;
- la catégorie active ;
- le temps total ;
- la répartition par activité ;
- les statistiques utiles ;
- l’historique exploitable.

Le ton visuel doit rester sobre, professionnel, clair et pédagogique.

---

## 3. Stack frontend retenue

- React
- Vite
- Tailwind CSS
- JavaScript moderne
- Hooks React simples
- Recharts pour les graphiques si nécessaire
- Pas de bibliothèque UI lourde sans nécessité

---

## 4. Principes UI globaux

### Style général

L’interface suit une logique SaaS moderne : minimalisme fonctionnel, fond clair, cartes blanches, bordures fines, navigation latérale fixe et contenu fluide.

Références visuelles : Linear, Vercel, Supabase, Clerk.

### Priorités

1. Lisibilité
2. Simplicité d’usage
3. Hiérarchie visuelle claire
4. Cohérence entre écrans
5. Interface facilement présentable
6. Code frontend découpé et maintenable

### À éviter

- animations complexes ;
- glassmorphism ;
- effets décoratifs excessifs ;
- composants trop longs ;
- styles Tailwind incohérents ;
- logique métier directement dans les composants UI.

---

## 5. Design tokens

### Couleurs principales

```txt
background: #f7f9fb
surface: #f7f9fb
surface-container-lowest: #ffffff
surface-container-low: #f2f4f6
surface-container: #eceef0
surface-container-high: #e6e8ea
surface-container-highest: #e0e3e5
on-background: #191c1e
on-surface: #191c1e
on-surface-variant: #464555
outline: #777587
outline-variant: #c7c4d8
primary: #3525cd
primary-container: #4f46e5
on-primary: #ffffff
error: #ba1a1a
error-container: #ffdad6
```

### Typographie

Police : Inter.

```txt
h1: 30px / 36px / 600 / -0.02em
h2: 24px / 32px / 600 / -0.01em
h3: 18px / 28px / 600 / -0.01em
body-base: 14px / 20px / 400
body-sm: 13px / 18px / 400
label-caps: 12px / 16px / 600 / 0.05em
```

### Radius

```txt
sm: 0.25rem
DEFAULT: 0.5rem
md: 0.75rem
lg: 1rem
xl: 1.5rem
full: 9999px
```

### Espacements

```txt
container-padding: 2rem
gutter: 1.5rem
sidebar-width: 260px
stack-sm: 0.5rem
stack-md: 1rem
stack-lg: 1.5rem
```

---

## 6. Architecture frontend recommandée

```txt
client/src/
├── assets/
│   └── logo.svg
├── components/
│   ├── layout/
│   │   ├── AppLayout.jsx
│   │   ├── AuthLayout.jsx
│   │   ├── Sidebar.jsx
│   │   └── Topbar.jsx
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Input.jsx
│   │   ├── Select.jsx
│   │   ├── Badge.jsx
│   │   ├── IconButton.jsx
│   │   ├── StatCard.jsx
│   │   ├── EmptyState.jsx
│   │   └── ConfirmDialog.jsx
│   ├── auth/
│   │   ├── LoginForm.jsx
│   │   └── RegisterForm.jsx
│   ├── timer/
│   │   ├── TimerCard.jsx
│   │   ├── TimerControls.jsx
│   │   ├── CategorySelector.jsx
│   │   └── InactivityPrompt.jsx
│   ├── sessions/
│   │   ├── SessionForm.jsx
│   │   ├── RecentSessions.jsx
│   │   ├── SessionsTable.jsx
│   │   └── SessionFilters.jsx
│   ├── stats/
│   │   ├── ActivityChart.jsx
│   │   ├── ActivityDistribution.jsx
│   │   └── CostSummary.jsx
│   └── settings/
│       ├── ProfileSettings.jsx
│       ├── AppPreferences.jsx
│       └── DataManagement.jsx
├── data/
│   └── categories.js
├── hooks/
│   ├── useAuth.js
│   ├── useTimer.js
│   ├── useInactivity.js
│   ├── useSessions.js
│   ├── useClients.js
│   └── useProjects.js
├── pages/
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── DashboardPage.jsx
│   ├── HistoryPage.jsx
│   └── SettingsPage.jsx
├── services/
│   ├── api.js
│   ├── authService.js
│   ├── clientService.js
│   ├── projectService.js
│   ├── sessionService.js
│   └── statsService.js
├── utils/
│   ├── formatTime.js
│   ├── formatCurrency.js
│   ├── formatDate.js
│   └── calculateSessionStats.js
├── App.jsx
├── main.jsx
└── index.css
```

---

## 7. Règles de composants

### Règles générales

- Un composant = une responsabilité.
- Noms en PascalCase.
- Hooks préfixés par `use`.
- Éviter les composants de plus de 150 lignes.
- La logique métier doit aller dans les hooks ou services.
- Les composants UI génériques ne doivent pas connaître l’API.
- Les pages composent les composants, mais ne contiennent pas trop de logique.

### Composants UI de base

#### Button

Variants :

- primary
- secondary
- ghost
- danger

États :

- default
- hover
- focus-visible
- loading
- disabled

#### Card

Utilisation : conteneur principal pour les données.

Style :

```txt
bg-white
border border-outline-variant
rounded-xl
p-6
shadow-sm facultatif
```

#### Input

États :

- default
- focus
- error
- disabled

Focus : bordure primary + ring discret.

#### Badge

Utilisation : catégorie, statut, client, projet.

Variants :

- development
- web
- communication
- inactivity
- other
- neutral

---

## 8. Layout global authentifié

### Desktop

Structure :

```txt
[ Sidebar 260px fixe ] [ Main content fluide ]
```

Sidebar :

- logo en haut ;
- nom produit ;
- sous-titre “Productivity Suite” ;
- bouton New Session ;
- navigation Dashboard / History / Settings ;
- état actif visible ;
- séparation claire avec border-right.

Main content :

- Topbar fixe ou sticky ;
- recherche globale ;
- icônes notification / aide / profil ;
- contenu avec padding 32px.

### Mobile

- Sidebar devient drawer ou menu caché.
- Topbar affiche un bouton menu.
- Les grilles passent en une colonne.
- Les tableaux deviennent des cards empilées.
- Les boutons principaux restent accessibles en bas ou en haut selon écran.

---

## 9. AuthLayout

Utilisé pour LoginPage et RegisterPage.

### Structure

```txt
Page full height
Fond #f7f9fb
Contenu centré
Logo
Titre
Sous-titre
Card formulaire
Lien secondaire sous la card
```

### LoginPage

Contenu :

- logo ;
- titre : “Welcome back” ;
- sous-titre : “Sign in to your account to continue” ;
- champ email ;
- champ password ;
- forgot password visible mais optionnel ;
- remember me optionnel ;
- bouton Sign In ;
- lien vers Sign Up.

Important :

La V1 du projet utilise email/mot de passe/JWT. Les boutons Google/GitHub doivent être retirés sauf si OAuth est réellement implémenté.

### RegisterPage

Contenu :

- logo ;
- titre : “Create an account” ;
- sous-titre : “Start tracking project time and productivity.” ;
- nom complet optionnel ;
- email ;
- mot de passe ;
- confirmation mot de passe ;
- checkbox conditions optionnelle ;
- bouton Create Account ;
- lien vers Login.

---

## 10. DashboardPage

Le dashboard est l’écran principal de travail.

### Objectif

Permettre à l’utilisateur de lancer une session, choisir un client/projet, suivre le temps en direct, changer de catégorie, voir la répartition et consulter rapidement les sessions récentes.

### Structure desktop recommandée

```txt
Topbar

Main grid 12 colonnes

Row 1:
- TimerCard: col-span-8
- TodayStats: col-span-4

Row 2:
- ActivityDistribution: col-span-6
- RecentSessions: col-span-6

Row 3 optionnelle:
- CostSummary: col-span-4
- ProductivitySummary: col-span-4
- BillableTimeSummary: col-span-4
```

### TimerCard

Contenu :

- label “Current Session” ;
- timer grand format ;
- statut : Running / Paused / Not started ;
- sélection projet ;
- sélection client ;
- sélection catégorie active ;
- boutons Start / Pause / Resume / Stop ;
- coût estimé de la session active si client.hourlyRate existe.

Règles :

- Le timer est l’élément le plus visible du dashboard.
- Le bouton principal dépend de l’état : Start, Pause, Resume.
- Stop doit demander confirmation si la session dure plus de quelques secondes.
- Si aucun client/projet n’existe, afficher un état vide avec CTA de création.

### Stats cards

Minimum :

- Total today ;
- Weekly average ;
- Estimated cost ;
- Billable time.

Chaque stat card doit contenir :

- titre court ;
- valeur forte ;
- icône discrète ;
- variation ou aide optionnelle.

### ActivityDistribution

Affiche la répartition du temps par catégorie.

V1 possible : bar chart simple.

Catégories :

- Développement ;
- Web / Recherche ;
- Communication ;
- Inactivité ;
- Autre.

Règles :

- Le graphique doit rester lisible même avec peu de données.
- Si aucune session n’est enregistrée : afficher un EmptyState.
- Les couleurs doivent rester sobres et cohérentes.

### RecentSessions

Affiche les dernières sessions terminées.

Chaque ligne :

- titre projet ;
- client ;
- catégorie dominante ou résumé ;
- durée ;
- plage horaire ;
- indicateur couleur.

---

## 11. HistoryPage

### Objectif

Permettre à l’utilisateur de retrouver, filtrer, consulter et exporter ses anciennes sessions.

### Structure

```txt
Topbar
Title: History
FilterBar
SessionsTable
Pagination
```

### FilterBar

Filtres :

- période ;
- client ;
- projet ;
- catégorie ;
- recherche texte ;
- bouton export.

### SessionsTable desktop

Colonnes recommandées :

- Date ;
- Client / Projet ;
- Description ou titre ;
- Catégorie dominante ;
- Durée ;
- Coût estimé ;
- Actions.

### Mobile

Remplacer le tableau par des cards :

```txt
Projet
Client
Date
Durée
Catégorie
Coût estimé
Actions
```

### États

- loading skeleton ;
- empty state ;
- no results after filters ;
- export loading ;
- error API.

---

## 12. SettingsPage

### Objectif

Permettre à l’utilisateur de gérer son profil, ses préférences d’inactivité et les actions de données.

### Structure

```txt
Title: Settings
Subtitle
Settings navigation tabs
Content cards
```

Sections :

1. Profile
2. Preferences
3. Data Management

### ProfileSettings

Champs :

- prénom / nom ou nom complet ;
- email ;
- avatar optionnel.

Pour la V1, l’avatar peut rester non fonctionnel ou être retiré si non implémenté.

### AppPreferences

Champs :

- inactivity timeout ;
- notifications optionnelles ;
- préférences d’affichage si disponibles.

Important :

Le PRD prévoit la modification du délai d’inactivité. Cette fonctionnalité doit être conservée.

### DataManagement

Actions :

- exporter les sessions ;
- réinitialiser les données.

Toute action destructive doit ouvrir une confirmation.

---

## 13. Règles timer

Le timer est géré côté frontend avec `useTimer`.

États :

```txt
idle
running
paused
stopped
```

Données :

```txt
startedAt
endedAt
elapsedSeconds
activeCategoryId
categoryDurations
isRunning
isPaused
```

Actions :

```txt
startTimer()
pauseTimer()
resumeTimer()
stopTimer()
resetTimer()
changeCategory(categoryId)
```

Règles :

- Le timer s’affiche en temps réel.
- Les durées sont stockées en secondes.
- On ne sauvegarde pas en SQL chaque seconde.
- La sauvegarde SQL se fait à l’arrêt.
- Le changement de catégorie clôt le segment précédent.
- Pause ne doit pas incrémenter le temps.
- Stop envoie la session et les time_entries à l’API.

---

## 14. Règles inactivité

Hook : `useInactivity`.

Événements écoutés :

- mousemove ;
- click ;
- keydown ;
- scroll ;
- touchstart.

Règles :

- délai par défaut : 60 secondes ;
- délai modifiable dans Settings ;
- ne jamais surveiller les applications système ;
- proposer confirmation avant passage en Inactivité ;
- conserver la catégorie précédente ;
- proposer retour à la catégorie précédente à la reprise.

---

## 15. États UX obligatoires

Chaque page importante doit prévoir :

- loading ;
- success ;
- error ;
- empty state ;
- disabled state ;
- confirmation destructive ;
- validation form ;
- API failure.

### Exemples

#### Aucun historique

Titre : “No sessions yet”
Texte : “Start your first session to see your tracked time here.”
CTA : “New Session”

#### Aucun résultat après filtre

Titre : “No matching sessions”
Texte : “Try changing the date range or removing a filter.”
CTA : “Clear filters”

#### Pas de projet

Titre : “Create a project first”
Texte : “Projects help you organize tracked time by client and scope.”
CTA : “Add project”

---

## 16. Accessibilité

Règles minimales :

- utiliser des labels visibles pour les champs ;
- focus visible sur tous les éléments interactifs ;
- boutons avec texte clair ;
- icônes décoratives en `aria-hidden` ;
- boutons icônes avec `aria-label` ;
- contraste suffisant ;
- navigation clavier possible ;
- modales avec focus trap si implémentées.

---

## 17. Conventions Tailwind

### Préférer

```txt
bg-background
bg-surface-container-lowest
text-on-surface
text-on-surface-variant
border-outline-variant
rounded-xl
p-6
gap-6
```

### Éviter

- couleurs arbitraires partout ;
- classes incohérentes entre pages ;
- spacing aléatoire ;
- duplication excessive ;
- longues chaînes Tailwind non factorisées pour composants réutilisables.

---

## 18. Ordre d’implémentation recommandé

1. Installer Vite + React + Tailwind.
2. Ajouter tokens Tailwind.
3. Créer les composants UI de base.
4. Créer AuthLayout + Login/Register.
5. Créer AppLayout + Sidebar + Topbar.
6. Créer Dashboard statique.
7. Ajouter useTimer.
8. Ajouter CategorySelector.
9. Ajouter clients/projets.
10. Ajouter sauvegarde session API.
11. Ajouter HistoryPage.
12. Ajouter SettingsPage.
13. Ajouter useInactivity.
14. Ajouter états loading/error/empty.
15. Tester responsive.
16. Nettoyer et documenter.

---

## 19. Checklist qualité frontend

Avant validation :

- Le projet démarre avec `npm run dev`.
- Aucune erreur console.
- Login/Register sont lisibles.
- Dashboard affiche correctement la session active.
- Timer start/pause/resume/stop fonctionne.
- Changement de catégorie correct.
- Durées par catégorie correctes.
- Session sauvegardée en SQL à l’arrêt.
- Historique rechargé depuis l’API.
- Settings permet de modifier le délai d’inactivité.
- Interface lisible desktop.
- Interface utilisable mobile.
- Aucun composant majeur ne dépasse 150 lignes.
- Les appels API sont isolés dans services.
- Les données privées sont filtrées côté backend par userId.

---

## 20. Notes importantes pour Cursor

Ne pas générer tout le projet d’un seul coup.

Avancer par étapes :

1. structure ;
2. design system ;
3. layouts ;
4. auth ;
5. dashboard statique ;
6. timer ;
7. API ;
8. historique ;
9. settings ;
10. tests et corrections.

À chaque étape :

- expliquer brièvement ce qui a été fait ;
- éviter les dépendances inutiles ;
- ne pas réécrire tout le projet pour un bug localisé ;
- garder les composants simples ;
- respecter les ADR existants.

