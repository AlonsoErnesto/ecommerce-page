# Arquitectura y Estructura

Guías técnicas para mantener una arquitectura escalable y desacoplada.

## Principios Generales

### 1. Feature-First Organization

Agrupar archivos por "feature" o dominio técnico cuando sea posible, en lugar de por tipo de archivo.

### 2. Separación Client/Server (Next.js)

- Definir claramente los límites entre Server Components y Client Components.
- Colocar directivas `'use client'` o `'use server'` solo donde sea estrictamente necesario.
- Mover lógica interactiva a las hojas de los componentes (hojas del árbol de renderizado).

### 3. Modularidad

- Código de UI desacoplado de la lógica de estado.
- Componentes "tontos" (presentational) que solo reciben props.
- Hooks personalizados para encapsular lógica de estado y efectos.
