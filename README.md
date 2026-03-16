# RoutingTS

Routing TypeScript multi-domaines avec paramètres typés + détection automatique des routes non utilisées.

## Installation

```bash
npm install
```

## Structure

```
route-helper.ts        # Helper defineRoute()
users.routes.ts        # Domaine Users
products.routes.ts     # Domaine Products
router.ts              # Point d'entrée (export * from domaines)
usage.ts               # Exemple
```

## Utilisation

**1. Créer un domaine** (`users.routes.ts`) :
```typescript
import { defineRoute } from './route-helper';

export const userProfile = defineRoute<{ id: string }>((params) => `/users/${params.id}`);
export const userSettings = defineRoute(() => '/users/settings');
```

**2. L'exposer** (`router.ts`) :
```typescript
export * from './users.routes';
export * from './products.routes';
```

**3. L'utiliser** :
```typescript
import { userProfile, productDetail } from './router';

userProfile({ id: '123' })     // '/users/123'
productDetail({ id: '456' })   // '/products/456'
```

## Scripts

```bash
npm start              # Exécute usage.ts
npm run check:routes   # Détecte les routes non utilisées (Knip)
```

## Détection automatique

Knip scanne tous les fichiers et détecte les routes jamais importées depuis `router.ts` :

```bash
npm run check:routes
# Unused exports (3)
# unusedProduct  products.routes.ts:6:14
# userSettings   users.routes.ts:5:14   
# unusedUser     users.routes.ts:6:14   
```

Exit code 1 si routes inutilisées

## Ajouter un domaine

1. Créer `orders.routes.ts` avec tes routes
2. Ajouter `export * from './orders.routes';` dans `router.ts`
3. C'est tout ! Knip détectera automatiquement les routes non utilisées
