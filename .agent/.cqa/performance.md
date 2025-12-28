# Performance Guidelines

Prácticas para asegurar una aplicación rápida y eficiente.

## Core Web Vitals

- **LCP (Largest Contentful Paint)**: Optimizar carga de imágenes principales y fuentes.
- **CLS (Cumulative Layout Shift)**: Definir tamaños fijos para imágenes y contenedores dinámicos para evitar saltos.
- **INP (Interaction to Next Paint)**: Evitar tareas largas en el main thread que bloqueen la interactividad.

## React Optimization

- **Memoization**: Usar `useMemo` para cálculos costosos y `useCallback` para funciones pasadas a componentes memoizados (`React.memo`).
- **Estados derivados**: No duplicar estado. Calcular valores derivados durante el render si es rápido.
- **Listas Virtuales**: Usar virtualización para renderizar listas muy largas (miles de elementos).

## Next.js Specifics

- **Imágenes**: Usar siempre `<Image />` component con `width` y `height` definidos.
- **Dynamic Imports**: Usar `next/dynamic` para cargar componentes pesados de forma diferida (lazy loading).
- **Font Optimization**: Usar `next/font` para prevenir Layout Shifts.
