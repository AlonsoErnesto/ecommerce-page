# Patrones de Diseño (React/Next.js)

Patrones comunes recomendados para resolver problemas de UI y lógica.

## 1. Container / Presentational Pattern

Separar la lógica (Container) de la visualización (Presentational).

- **Container**: Fetching de datos, gestión de estado.
- **Presentational**: Solo recibe props y renderiza UI.

## 2. Custom Hooks

Extraer lógica repetitiva o compleja a hooks propios.

- Cualquier lógica que use otros hooks (useState, useEffect) debe ser un custom hook si se reutiliza o si complica el componente.

## 3. Composition (Compound Components)

Para componentes complejos con sub-partes relacionadas (ej. Select, Dropdown).

- Usar `Context` internamente para compartir estado entre el padre y los hijos directos.
- Permite flexibilidad en el uso del componente.

## 4. Render Props (Uso selectivo)

Útil para compartir lógica de renderizado, aunque los Hooks suelen ser preferibles en la mayoría de casos modernos.
