# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

A production-ready Next.js 16 e-commerce application with comprehensive testing, authentication via Supabase, and API routes powered by Hono. Built with Bun as the package manager and runtime, featuring strict code quality standards.

## Common Development Commands

### Development & Build

```bash
# Start dev server with Turbopack (runs on http://localhost:3000)
bun run dev

# Production build
bun run build

# Start production server
bun run start

# Clean build artifacts and reinstall dependencies
bun run clean
```

### Code Quality

```bash
# Run ESLint (fails with any warnings)
bun run lint

# Auto-fix ESLint issues
bun run lint:fix

# Check code formatting
bun run format:check

# Format code with Prettier
bun run format

# Run all quality checks: lint + build + format + all tests
bun run check
```

### Testing

```bash
# Run all tests (E2E + Component)
bun run test

# Run Jest unit tests
bun run test:unit

# Run E2E tests with Playwright
bun run test:e2e

# Run component tests with Playwright
bun run test:ct

# Run unit tests with coverage report
bun run test:coverage

# Open Playwright UI for interactive debugging
bun run test:ui
```

### Bundle Analysis

```bash
# Analyze production bundle with visual report
bun run analyze

# Check bundle size against limits
bun run bundle-check
```

### Database

```bash
# Generate Prisma Client (runs automatically on postinstall)
bunx prisma generate

# Open Prisma Studio
bunx prisma studio

# Create new migration
bunx prisma migrate dev --name <migration_name>

# Apply migrations
bunx prisma migrate deploy
```

### Running Individual Tests

```bash
# Run specific E2E test file
bunx playwright test test/e2e/home.spec.ts

# Run specific component test
bunx playwright test test/components/button.spec.tsx -c playwright-ct.config.ts

# Run specific unit test
bun run test:unit hooks/__tests__/use-product-filter.test.ts

# Run test in debug mode
bunx playwright test --debug
```

## Architecture

### Route Structure

The application uses Next.js 16 App Router with route groups for organization:

- **`app/(auth)/`** - Unauthenticated routes (login, signup)
  - `login/` - Login and signup forms
  - `onboarding/` - Role selection for new users (vendedor/cliente)

- **`app/(protected)/`** - Authenticated routes requiring login
  - `(home)/` - Main product listing page (route group for home)
  - `films/`, `messages/`, `posts/`, `profile/`, `search/` - Feature pages
  - All protected routes share `NavbarMain` via `layout.tsx`

- **`app/api/[[...route]]/`** - API routes using Hono framework
  - Catch-all route handler for all API endpoints
  - Routes defined in `server/routes/` directory

### Authentication & Middleware Flow

1. **Middleware (`proxy.ts`)**: Intercepts all requests matching the config matcher
2. **Session Management (`utils/supabase/proxy.ts`)**:
   - Validates Supabase session
   - Checks user authentication status
   - Redirects logic:
     - Unauthenticated → `/login`
     - Authenticated without role → `/onboarding`
     - Authenticated with role on auth pages → `/` (home)
     - On onboarding with role → `/` (home)
3. **Test Bypass**: Set `SKIP_AUTH=true` in environment to bypass auth checks (used in E2E tests)

### API Architecture (Hono)

- **Framework**: Hono v4 (lightweight, edge-compatible)
- **Entry Point**: `app/api/[[...route]]/route.ts`
- **Route Organization**: Routes defined in `server/routes/`
- **Services**: Business logic in `server/services/`
- **Validation**: Uses `@hono/zod-validator` for request validation

Example route structure:

```
app/api/[[...route]]/route.ts  → Hono app with basePath '/api'
server/routes/onboarding.ts    → POST /api/onboarding
server/services/profile-service.ts → Business logic layer
```

### Database (Prisma + PostgreSQL)

- **ORM**: Prisma with PostgreSQL adapter (`@prisma/adapter-pg`)
- **Schema Location**: `prisma/schema.prisma`
- **Key Models**:
  - `Profile` - User profiles with roles (vendedor/cliente)
- **Supabase Integration**: Uses Supabase for auth + PostgreSQL database

### State Management & Data Fetching

- **TanStack Query (React Query)**: Primary state management for server state
  - Provider setup: `providers/query-provider.tsx`
  - Hooks location: `hooks/` directory
- **Server Components**: Leverage Next.js 16 Server Components where possible
- **Client Components**: Use for interactive features with Supabase client

### Component Architecture

- **UI Components**: `components/` directory
  - Headless UI for accessible primitives
  - Lucide React for icons
  - Framer Motion for animations
- **Layout Components**: `layout/` directory (e.g., `NavbarMain`)
- **Sections**: `sections/` directory for page-specific sections
- **Shared Utilities**: `utils/` directory

### Testing Architecture

Three-tier testing strategy (57 tests total):

1. **E2E Tests** (30 tests) - `test/e2e/`
   - Uses Playwright on port 3002 with `SKIP_AUTH=true`
   - Tests full user flows across routes
2. **Component Tests** (12 tests) - `test/components/`
   - Playwright Component Testing for UI components
   - Config: `playwright-ct.config.ts`

3. **Unit Tests** (15 tests) - `__tests__/` and `hooks/__tests__/`
   - Jest with React Testing Library
   - Tests hooks, utilities, and pure functions

**Key Testing Details**:

- E2E tests run on a separate port (3002) to avoid conflicts
- Auth is bypassed in tests using `SKIP_AUTH` environment variable
- Use `data-testid` attributes for stable selectors
- Traces and screenshots saved on failure in `test-results/`

### Path Aliasing

TypeScript paths configured in `tsconfig.json`:

```typescript
"@/*" → "./*"  // Root-level imports
```

Example: `import { updateSession } from '@/utils/supabase/proxy'`

## Code Quality Standards

### Linting & Formatting

- **ESLint**: Strict configuration with multiple plugins
  - `eslint-plugin-sonarjs` - Code quality and bug detection
  - `eslint-plugin-unicorn` - Best practices enforcement
  - `eslint-plugin-simple-import-sort` - Auto-sorted imports
  - `eslint-config-next` - Next.js specific rules
- **Prettier**: Enforces consistent formatting
  - Config: `prettier.config.cjs`
  - Plugins: Tailwind CSS class sorting, auto-organize imports
- **Pre-commit Hooks**: Husky + lint-staged
  - Auto-runs lint and format on staged files before commit

### TypeScript Configuration

- **Strict Mode**: Enabled (`strict: true`)
- **Target**: ES2017
- **Module Resolution**: Bundler (for Next.js)
- **Build Artifacts**: `.next/types/` for Next.js generated types

### CI/CD

GitHub Actions workflow (`.github/workflows/ci.yml`):

1. Install dependencies (frozen lockfile)
2. Lint check
3. Prettier check
4. Generate Prisma Client
5. Build & type check
6. Unit tests (Jest)
7. Component tests (Playwright)
8. E2E tests (Playwright)

Triggered on push/PR to `main` and `develop` branches.

## Important Patterns & Conventions

### Environment Variables

Required variables:

- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key
- `DATABASE_URL` - PostgreSQL connection string (for Prisma)
- `SKIP_AUTH` - Set to 'true' to bypass authentication (testing only)
- `ANALYZE` - Set to 'true' to enable bundle analysis

### Supabase Client Usage

- **Server Components**: Use `createClient()` from `utils/supabase/server.ts`
- **Client Components**: Use `createClient()` from `utils/supabase/client.ts`
- **Middleware**: Uses `createServerClient()` with cookie handling

### Styling Conventions

- **Tailwind CSS 4** with PostCSS
- **Design System**: Uses CSS variables via Tailwind config
- **Responsive**: Mobile-first approach
- **Animations**: Framer Motion for complex animations

### Data & Type Patterns

- Static data in `data/` directory (e.g., `products.ts`)
- TypeScript types in `types/` directory
- Zod schemas for runtime validation (API routes)

## Development Workflow Notes

1. **Install Dependencies**: Always use `bun install --frozen-lockfile` for consistency
2. **Branch Strategy**: Work on feature branches, PR to `develop`, then `main`
3. **Commit Format**: Follow conventional commits (used in GitHub)
4. **Testing**: Run `bun run check` before pushing to ensure all checks pass
5. **Prisma Changes**: After schema changes, run `bunx prisma generate` and create migration
6. **Bundle Size**: Monitor with `bun run analyze` - keep bundles optimized

## Key Dependencies

- **Framework**: Next.js 16 (with Turbopack dev mode)
- **Runtime**: Bun (package manager + runtime)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Database**: Prisma + PostgreSQL (via Supabase)
- **Auth**: Supabase SSR
- **API**: Hono v4 + Zod validation
- **State**: TanStack Query
- **Testing**: Playwright + Jest
- **UI**: Headless UI, Lucide icons, Framer Motion
