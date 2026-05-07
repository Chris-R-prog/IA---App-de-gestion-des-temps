time-tracker-app/
├── client/                 # React + Vite + Tailwind
├── server/                 # Node.js + Express
├── docs/
│   ├── PRD.md
│   └── ADR/
└── README.md
Stack retenue
Frontend : React + Vite + Tailwind
Backend : Node.js + Express
Base SQL : MySQL via XAMPP
ORM : Drizzle ORM
Auth : bcrypt + JWT

C’est aligné avec les règles projet : React/Vite/Tailwind côté front, Express côté back, SQL via XAMPP, Drizzle, bcrypt et JWT.

Modèle de données conseillé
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

Routes API
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me

GET    /api/clients
POST   /api/clients
PUT    /api/clients/:id
DELETE /api/clients/:id

GET    /api/projects
POST   /api/projects
PUT    /api/projects/:id
DELETE /api/projects/:id

GET    /api/sessions
POST   /api/sessions
GET    /api/sessions/:id
PUT    /api/sessions/:id
DELETE /api/sessions/:id

GET    /api/categories
GET    /api/stats/summary

Les routes sessions reprennent le besoin du PRD : créer, récupérer, modifier et supprimer les sessions.

Frontend
client/src/
├── components/
│   ├── Header.jsx
│   ├── LoginForm.jsx
│   ├── RegisterForm.jsx
│   ├── ClientSelector.jsx
│   ├── ProjectSelector.jsx
│   ├── SessionForm.jsx
│   ├── TimerControls.jsx
│   ├── CategorySelector.jsx
│   ├── TimeSummary.jsx
│   └── ActivityChart.jsx
├── pages/
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── DashboardPage.jsx
│   └── HistoryPage.jsx
├── hooks/
│   ├── useAuth.js
│   ├── useTimer.js
│   └── useInactivity.js
├── services/
│   ├── api.js
│   ├── authService.js
│   ├── sessionService.js
│   ├── clientService.js
│   └── projectService.js
├── utils/
│   └── formatTime.js
└── data/
    └── categories.js

Ça respecte la règle : composants simples, PascalCase, séparation logique/UI, hooks préfixés par use.

Backend
server/src/
├── app.js
├── server.js
├── db/
│   ├── index.js
│   └── schema.js
├── routes/
│   ├── auth.routes.js
│   ├── clients.routes.js
│   ├── projects.routes.js
│   ├── sessions.routes.js
│   ├── categories.routes.js
│   └── stats.routes.js
├── controllers/
├── services/
├── middlewares/
│   ├── auth.middleware.js
│   └── error.middleware.js
├── validators/
└── utils/