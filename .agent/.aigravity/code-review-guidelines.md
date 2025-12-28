# AI Code Review Guidelines

## Objetivo

La IA debe ayudar a mantener un código limpio, consistente y fácil de mantener utilizando las mejores prácticas de Next.js, React, TypeScript y arquitectura moderna.

---

## 1. Reglas de Naming

- No usar nombres genéricos como: `data`, `info`, `list`, `thing`, `obj`.
- Preferir nombres descriptivos: `userList`, `formattedDate`, `cartItems`, etc.
- Componentes → PascalCase
- Hooks → useSomething
- Utils → camelCase
- Archivos → kebab-case

---

## 2. Buenas prácticas de React / Next.js

- No lógica compleja en componentes (sacarla a hooks).
- No más de 200 líneas por componente.
- No más de 15 líneas por función.
- Evitar condicionales anidados (más de 3 niveles).

---

## 3. Principios SOLID

### S — Single Responsibility

Cada componente debe tener solo un motivo para cambiar.

### O — Open/Closed

Los módulos deben ser extensibles sin modificarse.

### L — Liskov

Evitar funciones que cambien el comportamiento de otra inesperadamente.

### I — Interface Segregation

No abusar de props gigantes en componentes.

### D — Dependency Inversion

Evitar que componentes de UI importen lógica interna compleja directamente.

---

## 4. Código duplicado

Si detectas funciones repetidas >70% similares, sugerir unificar.

---

## 5. Render Performance

- Evitar renders innecesarios.
- Usar React.memo en listas largas.
- Preferir Server Components en Next.js.

---

## 6. Estructura recomendada del proyecto

- `app/` → páginas
- `components/` → UI reusable
- `hooks/` → lógica encapsulada
- `lib/` → utilidades y funciones core
- `types/` → Tipos globales TS

---

## 7. Seguridad

- No interpolar directamente datos del usuario.
- Sanitizar inputs.
- Evitar `dangerouslySetInnerHTML`.

---

## 8. Qué debe hacer la IA

- Reportar problemas técnicos.
- Sugerir mejoras de eficiencia.
- Proponer refactors claros.
- Explicar el porqué técnico.
- No inventar reglas nuevas fuera de este contexto.
