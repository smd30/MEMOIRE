# KDSAssur - Frontend Angular

## Description
Frontend Angular pour la plateforme d'assurance automobile KDSAssur, avec une interface moderne et responsive.

## Fonctionnalités
- **Page d'accueil** avec design moderne
- **Header** avec logo, navigation et bouton de connexion
- **Section Hero** avec appel à l'action et illustration
- **Design responsive** pour tous les appareils
- **Palette de couleurs** : Bleu foncé (#1e3a8a) et Orange vif (#f97316)

## Structure du Projet
```
src/
├── app/
│   ├── components/
│   │   ├── header/          # Composant d'en-tête
│   │   └── hero/            # Composant de section principale
│   ├── pages/
│   │   └── home/            # Page d'accueil
│   ├── app.component.ts     # Composant principal
│   ├── app.routes.ts        # Configuration des routes
│   └── app.config.ts        # Configuration de l'application
├── styles.css               # Styles globaux
└── main.ts                  # Point d'entrée
```

## Composants

### Header Component
- Logo KDSAssur (KDS en bleu, Assur en orange)
- Informations de contact (+221 33 835 38 12)
- Icônes des réseaux sociaux (Facebook, WhatsApp)
- Bouton "Se Connecter"
- Navigation : ACCUEIL, MES VEHICULES, A PROPOS, CONTACT

### Hero Component
- Titre principal en blanc sur fond bleu foncé
- Boutons d'action : DEVIS et SOUSCRIRE
- Illustration du smartphone avec attestation d'assurance
- Détails du véhicule (immatriculation, marque, etc.)
- QR code simulé

## Installation et Démarrage

### Prérequis
- Node.js (version 18 ou supérieure)
- npm ou yarn
- Angular CLI

### Installation des dépendances
```bash
npm install
```

### Démarrage en mode développement
```bash
ng serve
```
L'application sera accessible à l'adresse : http://localhost:4200

### Build de production
```bash
ng build
```

### Tests
```bash
ng test
```

## Technologies Utilisées
- **Angular 17** - Framework principal
- **CSS3** - Styles et animations
- **Font Awesome** - Icônes
- **Responsive Design** - Mobile-first approach

## Palette de Couleurs
- **Bleu principal** : #1e3a8a (Bleu foncé)
- **Orange accent** : #f97316 (Orange vif)
- **Blanc** : #ffffff
- **Gris clair** : #f0f0f0
- **Gris foncé** : #333333

## Responsive Design
- **Desktop** : ≥1024px
- **Tablet** : 768px - 1023px
- **Mobile** : <768px
- **Small Mobile** : <480px

## Fonctionnalités à Venir
- [ ] Formulaire de devis
- [ ] Système d'authentification
- [ ] Dashboard client
- [ ] Gestion des véhicules
- [ ] Système de paiement
- [ ] Génération d'attestations

## Structure des Données
L'application est conçue pour fonctionner avec l'API Laravel backend qui gère :
- Utilisateurs et authentification
- Véhicules et contrats
- Devis et calculs de primes
- Paiements et attestations

## Développement
Pour ajouter de nouveaux composants :
```bash
ng generate component components/nom-du-composant
ng generate component pages/nom-de-la-page
```

## Support
Pour toute question ou problème, consultez la documentation Angular ou contactez l'équipe de développement.
