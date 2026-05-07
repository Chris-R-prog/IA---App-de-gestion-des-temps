
## Style de code

Utilise JavaScript moderne.

Utilise des composants React simples et lisibles.

Utilise les hooks React suivants si nécessaire :
- useState
- useEffect
- useMemo

Implémente fonctionnalité par fonctionnalité.
Lis d'abord le PRD et l’ADR correspondant.
Évite les optimisations prématurées.

Commente seulement les parties utiles à comprendre.

Ne surcharge pas le code avec trop de commentaires.

---

## Tailwind CSS

Utilise Tailwind CSS pour le design.

Le design doit être :
- aéré ;
- clair ;
- moderne ;
- lisible;
- cartes arrondies ;
- espacements réguliers ;
- hiérarchie claire.
- sobre ;
- responsive ;
- facile à lire.

Privilégie :
- des cartes avec bordures arrondies ;
- des espacements réguliers ;
- une hiérarchie visuelle claire ;
- des couleurs simples.

Éviter :
- animations complexes ;
- design trop complexe et excessif;
- glassmorphism ;

---

## Tests et vérifications

Avant de considérer une fonctionnalité terminée, vérifier :

- le projet démarre avec npm run dev ;
- aucune erreur n'apparaît dans la console ;
- le timer démarre correctement ;
- le timer peut être mis en pause ;
- le timer peut être arrêté ;
- l'authentification fonctionne;
- JWT fonctionne ;
- création client fonctionne ;
- création projet fonctionne ;
- création session fonctionne ;
- le changement de client fonctionne;
- le changement de projet fonctionne;
- le changement de catégorie fonctionne ;
- le temps total s'affiche correctement ;
- les temps par catégorie sont corrects ;
- statistiques correctes ;
- les clients, projets et sessions sont sauvegardés en base SQL et rechargés après connexion;
- l'interface reste lisible sur mobile et desktop.

---

## Debug

En cas de bug, procéder dans cet ordre :

1. Identifier le comportement attendu.
2. Vérifier le comportement réel.
3. Vérifier console frontend.
4. Vérifier API backend.
5. Vérifier état React.
6. Vérifier données SQL.
7. Corriger le minimum nécessaire.
8. Retester.

Ne pas réécrire tout le projet pour corriger un bug localisé.

---

## Méthode de travail avec Cursor

Ne pas générer tout le projet d'un seul coup si ce n'est pas nécessaire.

Avancer étape par étape :

1. Créer la structure du projet.
2. Configurer Vite, React et Tailwind.
3. Créer les composants principaux.
4. Ajouter la logique du timer.
5. Ajouter la gestion des catégories.
6. Ajouter la sauvegarde en base SQL avec Drizzle ORM.
7. Ajouter la synthèse visuelle.
8. Tester et debugger.
9. Rédiger le README.

Après chaque étape importante, expliquer brièvement ce qui a été fait.

---

## Documentation

Le README doit expliquer :

- le but du projet ;
- les fonctionnalités ;
- les technologies utilisées ;
- l'installation ;
- le lancement ;
- les limites du projet ;
- les pistes d'amélioration.

Le projet doit être compréhensible par quelqu'un qui découvre le code.

---

## Améliorations possibles

Les améliorations doivent rester optionnelles.

Exemples :
- export des sessions en JSON ;
- graphique plus avancé ;
- détection automatique d'activité via une application desktop ;
- statistiques par jour ;
- mode sombre.

Ne pas intégrer ces améliorations dans la version principale sans demande explicite.