#!/bin/bash
set -e

echo "🚀 Iniciando verificaciones locales..."

echo "-----------------------------------"
echo "📦 1. Verificando Tipos y Build..."
bun run build

echo "-----------------------------------"
echo "🧹 2. Linting (ESLint)..."
bun run lint

echo "-----------------------------------"
echo "✨ 3. Formatting (Prettier)..."
bun run format:check

echo "-----------------------------------"
echo "🧪 4. Testing (Unit & E2E)..."
bun run test

echo "-----------------------------------"
echo "✅ Todo listo! Tu código está limpio y probado."
