# Convenciones de Nomenclatura

Estándares para nombres de archivos, variables y funciones.

## Archivos y Directorios

- **Componentes**: `PascalCase` (e.g., `UserProfile.tsx`)
- **Utilidades/Hooks**: `camelCase` o `kebab-case` (e.g., `useAuth.ts`, `date-utils.ts`)
- **Páginas (Next.js)**: `page.tsx`, `layout.tsx` (estándar del framework)

## Código (TypeScript)

### Variables

- **Booleanos**: Prefijos `is`, `has`, `should` (e.g., `isVisible`, `hasError`).
- **Arrays**: Plural (e.g., `items`, `users`).
- **Constantes**: `UPPER_SNAKE_CASE` para valores fijos globales.

### Funciones

- **Acciones**: Verbo + Sustantivo (e.g., `getUser`, `submitForm`, `calculateTotal`).
- **Event Handlers**: `handle` + Evento (e.g., `handleClick`, `handleInputChange`).
- **Props de Eventos**: `on` + Evento (e.g., `onClick`, `onSubmit`).

### Tipos e Interfaces

- **Interfaces**: `PascalCase`. Evitar prefijo `I` (e.g., `User` en lugar de `IUser`).
- **Tipos**: `PascalCase`.
- **Props**: `NombreComponente + Props` (e.g., `ButtonProps`).
