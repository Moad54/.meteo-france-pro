# MÉTÉO ACADEMY — Next.js + PayPal
Site en français avec trois formules : NORMAL, PRO et PRO MAX.

## Installation
Node.js 18.17+ requis.
```bash
npm install
cp .env.example .env.local
npm run dev
```
Ouvrir http://localhost:3000.

## PayPal Sandbox
1. Aller sur https://developer.paypal.com/dashboard/
2. Créer une application REST Sandbox.
3. Copier Client ID et Secret dans `.env.local` :
```env
NEXT_PUBLIC_PAYPAL_CLIENT_ID=CLIENT_ID_SANDBOX
PAYPAL_CLIENT_ID=CLIENT_ID_SANDBOX
PAYPAL_CLIENT_SECRET=SECRET_SANDBOX
PAYPAL_ENV=sandbox
```
4. Redémarrer le serveur et tester avec un compte acheteur Sandbox.

Ne jamais exposer le Secret dans le navigateur, dans NEXT_PUBLIC_ ou dans GitHub.

## Déploiement Vercel
Importer le dépôt GitHub dans Vercel, ajouter les mêmes variables dans Settings > Environment Variables, puis déployer.

Pour passer en Live, utiliser les identifiants Live et PAYPAL_ENV=live uniquement après avoir vérifié l'éligibilité de votre compte PayPal à recevoir des paiements au Maroc.

## À compléter avant la vente
Formules : NORMAL 5 €, PRO 15 € et PRO MAX 25 € par mois. Source unique : lib/paypal-catalog.ts (affichage + montants PayPal serveur). Cartes cliquables vers /paiement/[plan].
Le paiement est créé et capturé côté serveur, puis le montant, la devise et la formule sont vérifiés. Cette version ne comprend pas encore les comptes apprenants, la base de données, l'activation automatique des accès premium, les abonnements récurrents, les remboursements ou les webhooks PayPal. Ces fonctions sont nécessaires avant la commercialisation réelle.
## Plateforme de formation (mise à jour)

Le site est devenu **Météo France Pro**, plateforme de formation en météorologie :

- `/formation` et `/formation/[slug]` : 11 leçons en français (contenu dans `lib/content.ts`).
- `/bibliotheque` : Bibliothèque PDF pilotée par `lib/pdfs.ts` ; déposer les fichiers dans `public/pdfs/`, aperçu intégré + téléchargement. Aucun PDF n'était présent dans le dépôt au départ.
- `/soutenir` : soutien PayPal unique 5 USD / 15 USD / 25 EUR (catalogue `lib/paypal-catalog.ts`), en plus des formules 5/15/25 €.
- `/carte` : carte météo interactive (Leaflet + Open-Meteo), dépendances corrigées.
- `/abonnement` : formules existantes conservées.
- `/admin` : préparation de contenu (brouillons navigateur, export/import JSON). Sans base de données ni authentification, la publication passe par le dépôt : leçons dans `lib/content.ts`, PDF dans `public/pdfs/` + `lib/pdfs.ts`, puis redéploiement Vercel.

### PayPal — configuration requise
Définir dans Vercel (Settings > Environment Variables) : `NEXT_PUBLIC_PAYPAL_CLIENT_ID`,
`PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, `PAYPAL_ENV` (`sandbox` ou `live`).
Sans ces variables, les boutons affichent un état « non configuré » et aucun paiement n'est collecté.
Ne jamais mettre le secret dans le code ou dans GitHub.

## Bibliothèque payante des abonnés

- Aperçu public (métadonnées uniquement) : `/bibliotheque`
- Espace client protégé : `/espace-client` ; lecture : `/espace-client/[id]` ;
  téléchargement PDF protégé : `/api/library/download/[id]`
- Accès : après capture PayPal vérifiée d'une formule (NORMAL 5 € = niveau 1,
  PRO 15 € = niveau 2, PRO MAX 25 € = niveau 3), le serveur émet un code
  d'accès signé HMAC valable 31 jours, posé en cookie httpOnly et affiché au
  client pour l'activer sur d'autres appareils (`/api/access/restore`).
- Variables d'environnement requises : `ACCESS_TOKEN_SECRET` (32+ caractères
  aléatoires) et `ADMIN_SECRET`, en plus des variables PayPal existantes.
  Sans `ACCESS_TOKEN_SECRET`, aucun accès n'est émis (pas de fausse sécurité).
- Contenu : catalogue dans `lib/library.ts` ; PDF protégés dans
  `content-protected/` (jamais `public/`). Ajout via `/admin` (validation)
  puis publication par le dépôt et redéploiement.
- Limites : pas de comptes utilisateurs ni de base de données — le code
  d'accès tient lieu d'identifiant ; pas de révocation individuelle ni de
  renouvellement automatique sans base de données/authentification externe.
