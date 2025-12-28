# 📚 Guía Completa de Testing - Proyecto E-Commerce

## 🎯 Visión General

Este proyecto cuenta con **57 tests automáticos** organizados en 3 categorías principales:

- ✅ E2E Tests (End-to-End)
- ✅ Component Tests
- ✅ Unit Tests

**Pass Rate: 100%** en todos los niveles.

---

## 📁 Estructura de Tests

```
test/
├── e2e/                    # 30 E2E tests
│   ├── auth-flow.spec.ts
│   ├── home.spec.ts
│   ├── navigation.spec.ts
│   ├── all-routes.spec.ts
│   ├── product-filtering.spec.ts
│   └── search.spec.ts
├── components/            # 12 Component tests
│   ├── button.spec.tsx
│   └── dropdown.spec.tsx
├── __tests__/            # Unit tests
│   └── app/
│       └── page.test.tsx
├── hooks/__tests__/
│   └── use-product-filter.test.ts
└── data/__tests__/
    └── products.test.ts
```

---

## 🚀 Comandos de Testing

### Ejecutar Tests por Tipo

```bash
# E2E Tests (Playwright)
bun run test:e2e

# Component Tests (Playwright CT)
bun run test:ct

# Unit Tests (Jest)
bun run test:unit

# Todos los tests
bun run test
```

### Tests en Modo UI

```bash
# Playwright UI para debugging
bun run test:ui

# Ver último reporte HTML
npx playwright show-report
```

### CI/CD Pipeline Completo

```bash
# Ejecuta: lint + build + format + tests
bun run check
```

---

## 📊 Desglose de Tests

### E2E Tests (30 tests)

#### 1. Auth Flow (4 tests)

- Login/Signup form display
- Toggle entre modos
- Contenido promocional
- Layout responsivo

#### 2. Home Page (8 tests)

- Banner principal con "Buy Now"
- 5 Dropdowns de filtros visibles
- Lista de productos con conteo
- Cards de productos
- Botones "Add to Cart"
- Información de productos (precios, ratings)

#### 3. Navigation (5 tests)

- Navegación a cada ruta
- Volver a Home
- Estado de navegación

#### 4. Protected Routes (9 tests)

- Carga de 6 rutas protegidas
- Navbar consistente
- Navegación entre rutas

#### 5. Product Filtering (2 tests)

- Filtrado por categoría
- Filtrado por precio

#### 6. Search Page (4 tests)

- Rendering correcto
- Sección animada
- Accesibilidad desde navegación

### Component Tests (12 tests)

#### Button Component (5 tests)

- Variantes (primary, secondary, ghost)
- Estados (disabled, loading)
- Interacciones (click)
- Animaciones

#### Dropdown Component (7 tests)

- Rendering con placeholder
- Display de valor seleccionado
- Apertura de menú
- Variantes (primary, secondary, ghost)
- Estado disabled
- Test IDs

### Unit Tests (15 tests)

#### useProductFilter Hook (6 tests)

- Filtrado por categoría
- Filtrado por precio
- Búsqueda
- Conteo de productos
- Combinación de filtros

#### Products Data (8 tests)

- Estructura de datos
- IDs únicos
- Precios válidos
- Ratings válidos
- Categorías diversas

#### Home Page Component (1 test)

- Rendering correcto

---

## ⚙️ Configuración Especial

### Auth Bypass para E2E Tests

Los E2E tests usan `SKIP_AUTH='true'` para evitar redirecciones a login:

```typescript
// playwright.config.ts
webServer: {
  env: {
    SKIP_AUTH: 'true'
  }
}

// utils/supabase/proxy.ts
const shouldSkipAuth = process.env.SKIP_AUTH === 'true'
```

### Puerto Custom para Tests

Tests E2E corren en puerto `3002` para evitar conflictos:

```typescript
webServer: {
  command: 'bun run start -- -p 3002',
  url: 'http://localhost:3002'
}
```

---

## 🐛 Debugging Tests

### Ver Tests Fallidos

```bash
# Modo headed (ver navegador)
bunx playwright test --headed

# Modo debug
bunx playwright test --debug

# UI Mode (recomendado)
bun run test:ui
```

### Generar Traces

Los traces se guardan automáticamente en `test-results/` cuando hay fallos.

```bash
# Ver trace
bunx playwright show-trace test-results/XXX/trace.zip
```

---

## 📝 Buenas Prácticas

### 1. **Selectores Estables**

Usar `data-testid` para elementos críticos:

```tsx
<Dropdown testId="filter-category" ... />
```

### 2. **Esperas Implícitas**

Usar `expect().toBeVisible()` en lugar de `waitFor`:

```typescript
await expect(page.getByRole('button')).toBeVisible()
```

### 3. **Test Isolation**

Cada test debe ser independiente:

```typescript
test.beforeEach(async ({ page }) => {
  await page.goto('/')
})
```

### 4. **Assertions Claras**

Nombres descriptivos y assertions específicas:

```typescript
test('should display product filters', async ({ page }) => {
  await expect(page.getByTestId('filter-category')).toBeVisible()
})
```

---

## 📈 Próximos Pasos

### Tests Adicionales Recomendados

1. **Visual Regression** - Screenshots de componentes críticos
2. **Performance Testing** - Lighthouse CI
3. **Accessibility** - axe-core integration
4. **API Tests** - Testing de endpoints Hono
5. **Coverage Reports** - Istanbul/NYC

### Mejoras Sugeridas

- [ ] Agregar tests para `NavbarMain` component
- [ ] Agregar tests para `ProductCard` component
- [ ] Tests de integración para Onboarding flow
- [ ] Tests de API routes

---

## 🎓 Recursos

- [Playwright Docs](https://playwright.dev)
- [Testing Library](https://testing-library.com)
- [Jest Docs](https://jestjs.io)

---

**Última actualización**: 2025-12-26  
**Versión**: 1.0.0  
**Mantenedor**: @AlonsoErnesto
