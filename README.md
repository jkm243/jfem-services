# JFEM SERVICES - Site Corporate

Site web corporate pour le Groupe JFEM SERVICES, spécialisé dans les solutions intégrées internationales.

## Structure du Projet

### Pages Principales

- **Accueil** (`/`) - Page d'accueil complète avec toutes les sections
- **À Propos** (`/a-propos`) - À développer
- **Services** (pages individuelles) - À développer :
  - Voyage & Tourisme (`/voyage-tourisme`)
  - Fret International (`/fret-international`)
  - Aviation & Charter (`/aviation-charter`)
  - Véhicules Blindés (`/vehicules-blindes`)
  - Consulting (`/consulting`)
  - Projets Agricoles (`/projets-agricoles`)
  - Import / Export (`/import-export`)
- **Contact** (`/contact`) - Page de contact dédiée (à développer)
- **Espace Client** (`/espace-client`) - À développer avec authentification

### Composants

- `Header.tsx` - En-tête avec navigation et sélecteur de langue
- `Hero.tsx` - Section héro avec image de fond et CTA
- `Services.tsx` - Grille de cartes des services du groupe
- `Credibility.tsx` - Section avec chiffres clés et points de confiance
- `Partners.tsx` - Section partenaires avec logos
- `Contact.tsx` - Formulaire de contact avec coordonnées
- `Footer.tsx` - Pied de page avec liens et informations

## Technologies

- **React 18** avec TypeScript
- **Vite** pour le build et le dev
- **Tailwind CSS** pour le styling
- **Lucide React** pour les icônes

## Design

Le design s'inspire du site Localiza (entreprise brésilienne de location de véhicules) avec :
- Une palette de couleurs verte professionnelle (emerald-600)
- Un design épuré et corporate
- Une navigation claire et intuitive
- Des sections bien structurées avec hiérarchie visuelle
- Un design responsive mobile-first

## Commandes

```bash
# Installation
npm install

# Développement (démarre automatiquement)
npm run dev

# Build pour production
npm run build

# Preview du build
npm run preview

# Linting
npm run lint

# Type checking
npm run typecheck
```

## Prochaines Étapes

### Backend à Intégrer

1. **Authentification** - Supabase Auth pour l'espace client
2. **Base de données** - Supabase pour :
   - Stockage des demandes de contact
   - Gestion des devis
   - Gestion des utilisateurs clients
   - Historique des projets

3. **Formulaires** - Connexion des formulaires à l'API :
   - Formulaire de contact principal
   - Formulaires spécifiques par service (devis)
   - Module d'estimation (fret/charter)

4. **CMS Headless** - Pour la gestion du contenu :
   - Prismic ou Contentful recommandé
   - Gestion multilingue (FR, EN, PT)
   - Gestion des partenaires
   - Contenu des pages services

### Pages à Développer

- Page À Propos avec histoire du groupe
- Pages individuelles pour chaque service avec :
  - Description détaillée
  - Galerie photos
  - Formulaire de devis spécifique
  - Témoignages clients
- Page Contact dédiée
- Espace Client avec dashboard
- Back-office admin pour gérer les demandes

### Fonctionnalités Avancées

- Module d'estimation de prix (fret/charter)
- Système de réservation en ligne
- Chat en direct / Support client
- Blog / Actualités
- Galerie de réalisations
- Témoignages clients
- FAQ par service

## Configuration

Les variables d'environnement seront nécessaires pour :
- Supabase (URL et clés API)
- CMS Headless (clés API)
- Services tiers (email, analytics, etc.)

Créer un fichier `.env` avec :
```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

## Notes

- Le site est actuellement en français uniquement
- L'internationalisation (i18n) sera ajoutée plus tard
- Les images sont actuellement des placeholders de Pexels
- Les logos partenaires sont des placeholders
- Le formulaire de contact n'est pas encore connecté à un backend

## Contact Développeur

Pour toute question sur le développement, contacter l'équipe technique.
