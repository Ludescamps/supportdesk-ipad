# SupportDesk iPad

Appli web autonome pour iPad (et tout navigateur récent) : notes, documents et photos, mémos vocaux, liens, étiquettes, épingles, agenda, tickets et Enigma.

## Où sont les données ?

**Uniquement sur l'appareil.** Ce dépôt ne contient que le code de l'appli, jamais de données.

- Tout ce que vous enregistrez est chiffré sur l'appareil (AES-GCM 256 bits) avec une clé tirée de votre mot de passe (PBKDF2-SHA-256, 600 000 itérations), puis rangé dans le stockage local du navigateur (IndexedDB).
- Aucune donnée n'est envoyée sur le réseau. La politique de sécurité de la page interdit toute connexion vers un autre site.
- Le mot de passe n'est enregistré nulle part : s'il est perdu, les données le sont aussi.
- L'appli se verrouille seule après quelques minutes sans activité.
- La sauvegarde (Réglages → Créer une sauvegarde) produit un fichier déjà chiffré, avec le même mot de passe.

## Installation sur iPad

1. Ouvrir l'adresse GitHub Pages de ce dépôt dans **Safari**.
2. Bouton **Partager** → **Sur l'écran d'accueil**.
3. Ouvrir l'appli depuis l'écran d'accueil, puis choisir un mot de passe d'au moins 10 caractères.

Une fois installée, l'appli fonctionne sans connexion. Les mises à jour du code sont proposées par un bandeau « Mettre à jour ».

## Limites

- Les données d'un iPad ne se synchronisent pas avec la clé SupportDesk ni avec un autre appareil. Pour les déplacer : sauvegarde, puis « Restaurer / fusionner » sur l'autre appareil.
- Les diagnostics et scripts (PowerShell, CMD, Bash) de la version PC n'existent pas sur iPad.
- Enigma garde ses propres réglages et messages dans le stockage du navigateur, à part du coffre chiffré de l'appli.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page de l'appli et politique de sécurité |
| `app.js` | Toute la logique : chiffrement, stockage, écrans |
| `style.css` | Mise en page (iPad paysage, portrait, petit écran) |
| `sw.js` | Mode hors connexion (met en cache le code, jamais les données) |
| `manifest.webmanifest`, `icons/` | Installation sur l'écran d'accueil |
| `enigma/` | Machine Enigma et messagerie Morse — © 2026 Patcher |
