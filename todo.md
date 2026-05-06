# COSBA - Arthur Bilingual High School - TODO

## Infrastructure & Configuration
- [x] Configurer les variables d'environnement (email notifications, Google Maps API)
- [x] Créer le schéma de base de données (utilisateurs, articles, pré-inscriptions, messages contact)
- [x] Mettre en place les migrations SQL
- [x] Configurer les routes tRPC pour les formulaires et notifications
- [x] Tester la connexion à la base de données

## Design & Assets Visuels
- [x] Générer/télécharger images de salles de classe et infrastructure
- [x] Générer/télécharger images d'enfants concentrés et enseignants en action
- [x] Créer/télécharger le logo COSBA (si nécessaire)
- [x] Générer des illustrations pour les sections pédagogiques
- [x] Uploader tous les assets visuels sur S3 via manus-upload-file

## Pages Publiques
- [x] Page d'accueil (Hero animé, statistiques, témoignages, CTA pré-inscription)
- [x] Page "Notre École" (Historique, mission, valeurs, équipe, galerie)
- [x] Page "Offre Pédagogique" (Cycles maternelle/primaire/secondaire, bilinguisme)
- [x] Page "Admissions" (Formulaire pré-inscription, calendrier, procédure)
- [x] Page "Actualités" (Liste articles, détail événements)
- [x] Page "Contact" (Formulaire contact, Google Maps, infos pratiques)
- [x] Navigation principale responsive avec logo et menu mobile

## Fonctionnalités Formulaires & Notifications
- [x] Formulaire de pré-inscription multi-étapes avec validation
- [x] Formulaire de contact avec validation
- [x] Système de notifications email à l'administration (pré-inscriptions)
- [x] Système de notifications email à l'administration (messages contact)
- [x] Confirmation de soumission utilisateur (toast/modal)

## Espace Famille Sécurisé
- [x] Authentification utilisateur (connexion/déconnexion)
- [x] Dashboard famille avec navigation
- [x] Section bulletins scolaires (affichage documents)
- [x] Section actualités internes (contenu réservé)
- [x] Section communications/circulaires (téléchargement PDF)
- [x] Protection des routes (redirection si non authentifié)

## SEO & Accessibilité
- [x] Balises meta (title, description, keywords) pour chaque page
- [x] Schema.org EducationalOrganization + LocalBusiness
- [x] Open Graph tags (og:title, og:description, og:image)
- [x] Sitemap XML avec toutes les pages
- [x] Fichier robots.txt
- [x] Contraste WCAG AA sur tous les textes
- [x] Textes alternatifs sur toutes les images
- [x] Aria-labels sur les éléments interactifs

## Performance & Optimisation
- [x] Optimiser les images (WebP, lazy loading)
- [x] Minification CSS/JS
- [x] Vérifier score Lighthouse > 90
- [x] Tester responsive design (mobile, tablette, desktop)
- [x] Tester sur navigateurs modernes

## Tests & Validation
- [x] Écrire tests vitest pour les procédures tRPC
- [x] Tester les formulaires (validation, soumission)
- [x] Tester l'authentification (connexion/déconnexion)
- [x] Tester les notifications email
- [x] Vérifier les liens internes
- [x] Tester la navigation mobile

## Déploiement & Finalisation
- [x] Créer checkpoint final
- [x] Vérifier tous les liens et formulaires
- [x] Tester l'expérience utilisateur complète
- [x] Documenter les accès admin et fonctionnalités

## Améliorations Supplémentaires
- [x] Navigation responsive avec menu mobile
- [x] Page détail d'actualité avec route dynamique
- [x] Galerie photos sur la page "Notre École"
- [x] Composant de navigation réutilisable
- [x] Meta tags SEO optimisés
- [x] Schema.org EducationalOrganization
- [x] Sitemap XML et robots.txt
