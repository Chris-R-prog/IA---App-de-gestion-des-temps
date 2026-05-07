# ADR-009 — Gestion basique de l’inactivité

## Statut
Accepté

## Contexte

L’application doit permettre de mesurer une part du temps d’inactivité pendant une session de travail.  
Le PRD prévoit une gestion basique de l’inactivité en V1, limitée au navigateur, sans surveillance globale de l’ordinateur. :contentReference[oaicite:0]{index=0}

Le projet interdit également toute surveillance intrusive ou lecture des applications système. :contentReference[oaicite:1]{index=1}

## Décision

En V1, l’application ne détectera pas automatiquement l’activité sur tout l’ordinateur.

Elle écoutera uniquement les interactions utilisateur dans le navigateur :

- mouvements de souris ;
- clics ;
- touches clavier ;
- scroll.

Si aucune interaction n’est détectée pendant 60 secondes, l’application proposera à l’utilisateur de passer en catégorie **Inactivité**.

L’utilisateur gardera toujours le contrôle de la catégorie active.

## Fonctionnement retenu

1. Le timer démarre normalement avec une catégorie choisie manuellement.
2. L’application surveille les événements navigateur.
3. Après 60 secondes sans interaction, une alerte ou confirmation est affichée.
4. Si l’utilisateur confirme, le temps suivant est enregistré dans la catégorie **Inactivité**.
5. Dès que l’utilisateur interagit à nouveau, l’application peut proposer de revenir à la catégorie précédente.

## Justification

Cette solution est simple, non intrusive et cohérente avec la V1.

Elle respecte le principe du suivi manuel des catégories, où l’utilisateur reste responsable de la catégorie active. :contentReference[oaicite:2]{index=2}

Elle évite aussi les solutions plus complexes comme Electron, les API système ou la lecture des applications ouvertes.

## Conséquences

### Positives

- Simple à implémenter.
- Respecte la vie privée.
- Fonctionne directement dans React.
- Compatible avec le timer existant.
- L’utilisateur garde le contrôle.

### Négatives

- Ne détecte pas l’inactivité globale de l’ordinateur.
- Ne sait pas si l’utilisateur travaille dans une autre application.
- Les statistiques restent partiellement dépendantes des confirmations utilisateur.

## Règles d’implémentation

- Créer un hook `useInactivity.js`.
- Écouter les événements navigateur utiles.
- Utiliser un délai par défaut de 60 secondes.
- Permettre de modifier ce délai dans les paramètres.
- Ne pas lire les applications système.
- Ne pas basculer automatiquement sans contrôle utilisateur.
- Stocker le temps d’inactivité en secondes.
- Sauvegarder la catégorie **Inactivité** avec les autres `time_entries`.

## Critères de validation

- L’inactivité est détectée après 60 secondes sans interaction.
- Une confirmation est proposée à l’utilisateur.
- Le temps peut être comptabilisé en catégorie **Inactivité**.
- L’utilisateur peut reprendre une catégorie précédente.
- Le système ne surveille pas l’activité hors navigateur.
- Le timer et les temps par catégorie restent cohérents.