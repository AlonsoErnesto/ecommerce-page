# 1. Instalación rápida

bun install

# Desarrollo con Turbo

bun run dev

# Análisis de bundle

bun run analyze

# Type checking

bun run type-check

# Limpieza completa

bun run clean

# Instalación de dependencias específicas

bun add @next/bundle-analyzer --dev
bun add sharp # Para optimización de imágenes en producción

# 2. CI local:

# 1. instalá lo mismo que usará el CI

bun install --frozen-lockfile

# 2. corridas rápidas

bun run type-check # TypeScript
bun run lint # ESLint
bunx prettier --check . # formato

# 3. si falla lint o prettier, auto-fix

bun run lint:fix # tu script ya tiene --fix
bunx prettier --write . # formatea todo

# 3. Herramientas de Desarrollo

Las tres trabajan juntas como un equipo:

Herramienta Función
ESLint Reglas sintácticas + calidad
Prettier Formato
Husky Garantía antes del commit
CI Types Type safety
SonarCloud Arquitectura, SOLID, duplicación, deuda técnica
Antigravity AI Feedback contextual, refactors, patrones
PR Template Guía para revisiones

👉 SIGUES UNA ARQUITECTURA PERFECTA:
Lint (local) + Sonar (ci) + IA (contextual)
