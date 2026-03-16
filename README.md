# RoutingTS

Routing TypeScript avec paramètres typés + détection automatique des routes non utilisées.

## Installation

```bash
npm install
```

## Utilisation

**Définir des routes :**
```typescript
// router.ts
export const home = defineRoute(() => '/');
export const vehicule = defineRoute<{ id: string }>((params) => `/vehicule/${params.id}`);
```

**Les utiliser :**
```typescript
import { home, vehicule } from './router';

home()                      // '/'
vehicule({ id: '123' })     // '/vehicule/123'
vehicule({ id: 123 })       // ❌ Erreur TypeScript
vehicule()                   // ❌ Erreur TypeScript
vehicule({ id: '123', extra: 'x' }) // ❌ Erreur TypeScript
```

## Scripts

```bash
npm start              # Exécute usage.ts
npm run check:routes   # Détecte les routes non utilisées (Knip)
```

## Détection automatique

Knip scanne tous les fichiers et détecte les routes jamais importées :

```bash
npm run check:routes
# Unused exports (1)
# unused  router.ts:13:14
```

Exit code 1 si routes inutilisées → prêt pour CI/CD.

## Next.js

Fonctionne nativement. Knip scanne `pages/`, `app/`, `components/` automatiquement.
