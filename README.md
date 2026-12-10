# pret-online

Plateforme de gestion de prêts en ligne (**PrêtExpress**) construite avec **Next.js App Router**, **Server Actions**, **Tailwind CSS**, **NextAuth v5** et **PostgreSQL (Neon)**.

## Fonctionnalités

- **Espace public** : présentation des offres de prêt, simulateur de mensualités interactif, formulaire de contact.
- **Authentification** : inscription, connexion sécurisée (NextAuth v5 Credentials + JWT + bcryptjs).
- **Espace client** : tableau de bord, dépôt de demandes de prêt multi-étapes, suivi des dossiers et pièces justificatives, gestion du profil.
- **Espace administrateur / agent** : statistiques globales, instruction des demandes (changement de statut, notes), gestion des offres de prêt et des utilisateurs.

## Installation locale

1. Installer les dépendances :
   ```bash
   npm install
   ```

2. Configurer les variables d'environnement en copiant `.env.example` vers `.env.local` et en renseignant vos identifiants :
   ```bash
   cp .env.example .env.local
   ```

3. Initialiser le schéma PostgreSQL (`schema.sql`) et les données initiales :
   ```bash
   node scripts/seed.js
   ```

4. Lancer l'application :
   ```bash
   npm run dev
   ```
