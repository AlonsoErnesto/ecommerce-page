# 🧪 Testing & Code Quality Guide

> Comprehensive documentation for testing strategies, code quality tools, and CI/CD workflows

## 📑 Table of Contents

- [Testing Strategy](#-testing-strategy)
- [Running Tests](#-running-tests)
- [Code Quality Tools](#-code-quality-tools)
- [Pre-commit Hooks](#-pre-commit-hooks)
- [CI/CD Workflows](#-cicd-workflows)
- [Local Quality Checklist](#-local-quality-checklist)
- [Troubleshooting](#-troubleshooting)

---

## 🎯 Testing Strategy

Our testing approach follows the testing pyramid, ensuring comprehensive coverage at all levels:

```
        /\
       /  \      E2E Tests (Playwright)
      /____\     - Full user flows
     /      \    - Cross-browser testing
    /________\
   /          \  Component Tests (Playwright CT)
  /____________\ - UI component behavior
 /              \
/________________\ Unit Tests (Jest)
                   - Business logic
                   - Utility functions
```

### Test Types

| Type          | Tool          | Purpose                             | Speed     | Coverage |
| ------------- | ------------- | ----------------------------------- | --------- | -------- |
| **Unit**      | Jest          | Test individual functions and logic | ⚡ Fast   | High     |
| **Component** | Playwright CT | Test React components in isolation  | 🚀 Medium | Medium   |
| **E2E**       | Playwright    | Test complete user workflows        | 🐌 Slow   | Low      |

---

## 🚀 Running Tests

### Quick Commands

```bash
# Run all tests (E2E + Component)
bun run test

# Run specific test suites
bun run test:unit        # Jest unit tests
bun run test:e2e         # Playwright E2E tests
bun run test:ct          # Playwright component tests

# Development & debugging
bun run test:ui          # Open Playwright UI mode (interactive)
bun run test:coverage    # Generate coverage report
```

### Unit Tests (Jest)

**Location:** `__tests__/**/*.test.ts(x)`

```bash
# Run all unit tests
bun run test:unit

# Run with coverage
bun run test:coverage

# Watch mode (auto-run on changes)
bun run test:unit --watch

# Run specific test file
bun run test:unit __tests__/components/Button.test.tsx
```

**Configuration:** `jest.config.ts`

### Component Tests (Playwright)

**Location:** `test/**/*.spec.tsx`

```bash
# Run all component tests
bun run test:ct

# Run in headed mode (see browser)
bun run test:ct --headed

# Debug mode
bun run test:ct --debug
```

**Configuration:** `playwright-ct.config.ts`

### E2E Tests (Playwright)

**Location:** `test/e2e/**/*.spec.ts`

```bash
# Run all E2E tests
bun run test:e2e

# Run specific browser
bun run test:e2e --project=chromium

# Run in UI mode (recommended for development)
bun run test:ui

# Generate test report
bunx playwright show-report
```

**Configuration:** `playwright.config.ts`

---

## 🛠 Code Quality Tools

### 1. ESLint - Code Linting

**Purpose:** Enforce code quality, catch bugs, and maintain consistency

**Configuration:** `eslint.config.mjs`

**Plugins:**

- `eslint-config-next` - Next.js best practices
- `eslint-plugin-sonarjs` - Detect code smells and bugs
- `eslint-plugin-unicorn` - Modern JavaScript best practices
- `eslint-plugin-simple-import-sort` - Auto-sort imports
- `eslint-plugin-react-hooks` - React Hooks rules
- `eslint-plugin-react-refresh` - Fast Refresh compatibility

**Commands:**

```bash
# Check for issues
bun run lint

# Auto-fix issues
bun run lint:fix

# Lint specific files
bun run eslint app/page.tsx
```

**Rules Enforced:**

- ✅ No unused variables
- ✅ No console statements (warnings)
- ✅ Proper React Hook dependencies
- ✅ TypeScript strict mode
- ✅ Import/export organization
- ✅ Code complexity limits
- ✅ Security best practices

### 2. Prettier - Code Formatting

**Purpose:** Ensure consistent code style across the codebase

**Configuration:** `prettier.config.cjs`

**Plugins:**

- `prettier-plugin-tailwindcss` - Sort Tailwind classes
- `prettier-plugin-organize-imports` - Auto-organize imports
- `prettier-plugin-sort-json` - Sort JSON files

**Commands:**

```bash
# Check formatting
bun run format:check

# Auto-format all files
bun run format

# Format specific files
bunx prettier --write app/page.tsx
```

**Settings:**

- Single quotes
- 2-space indentation
- Semicolons required
- Trailing commas (ES5)
- 80 character line width

### 3. TypeScript - Type Checking

**Purpose:** Catch type errors and improve code reliability

**Configuration:** `tsconfig.json`

**Strict Mode Enabled:**

- ✅ `strict: true`
- ✅ `noUncheckedIndexedAccess: true`
- ✅ `noImplicitReturns: true`
- ✅ `noFallthroughCasesInSwitch: true`

**Type checking happens automatically during:**

- Development (`bun run dev`)
- Build (`bun run build`)
- CI/CD pipeline

### 4. SonarCloud - Code Quality Analysis

**Purpose:** Detect bugs, vulnerabilities, code smells, and technical debt

**Configuration:** `sonar-project.properties`

**Metrics Tracked:**

- 🐛 Bugs
- 🔒 Security vulnerabilities
- 💩 Code smells
- 📊 Code coverage
- 🔄 Code duplication
- 📈 Maintainability rating
- 🛡️ Security rating

**Dashboard:** Check your SonarCloud project for detailed reports

---

## 🪝 Pre-commit Hooks

We use **Husky** + **lint-staged** to ensure code quality before commits.

### What Runs on Commit?

**Configuration:** `.lintstagedrc.mjs`

```javascript
// For TypeScript files
*.{ts,tsx} → ESLint --fix → Prettier --write

// For other files
*.{json,md,yml} → Prettier --write
```

### Setup

```bash
# Husky is automatically installed with dependencies
bun install

# Manually trigger pre-commit hook
bunx lint-staged
```

### Bypass (Not Recommended)

```bash
# Skip pre-commit hooks (use with caution!)
git commit --no-verify -m "your message"
```

---

## ⚙️ CI/CD Workflows

### GitHub Actions Workflows

#### 1. Main CI Pipeline (`ci.yml`)

**Triggers:** Push/PR to `main` or `develop`

**Steps:**

1. ✅ Checkout code
2. ✅ Setup Bun
3. ✅ Install dependencies (`--frozen-lockfile`)
4. ✅ Install Playwright browsers
5. ✅ Run ESLint
6. ✅ Check Prettier formatting
7. ✅ Build & Type check
8. ✅ Run Jest unit tests
9. ✅ Run Playwright component tests
10. ✅ Run Playwright E2E tests
11. ✅ Upload test reports (artifacts)

**Status:** [![CI](https://github.com/AlonsoErnesto/ecommerce-page/actions/workflows/ci.yml/badge.svg)](https://github.com/AlonsoErnesto/ecommerce-page/actions/workflows/ci.yml)

#### 2. SonarCloud Analysis (`ci-sonar.yml`)

**Triggers:** Push/PR to `main` or `develop`

**Steps:**

1. ✅ Checkout code (full history)
2. ✅ Setup Bun
3. ✅ Install dependencies
4. ✅ Run ESLint
5. ✅ SonarCloud scan

**Requirements:**

- `SONAR_TOKEN` secret configured in GitHub

---

## ✅ Local Quality Checklist

Before pushing code, run these commands to ensure CI will pass:

### Complete Check (Recommended)

```bash
# Run everything at once
bun run check
```

This runs:

1. `bun run lint` - ESLint validation
2. `bun run build` - TypeScript & build check
3. `bun run format:check` - Prettier validation
4. `bun run test` - All tests (E2E + Component)

### Step-by-Step Check

```bash
# 1. Check linting
bun run lint
# ❌ If fails → bun run lint:fix

# 2. Check formatting
bun run format:check
# ❌ If fails → bun run format

# 3. Check types & build
bun run build

# 4. Run tests
bun run test:unit --passWithNoTests  # Unit tests
bun run test:ct                       # Component tests
bun run test:e2e                      # E2E tests
```

### Quick Fix Commands

```bash
# Auto-fix most issues
bun run lint:fix && bun run format
```

---

## 🔧 Troubleshooting

### Common Issues

#### ❌ ESLint Errors

```bash
# Problem: Linting fails with errors
# Solution: Auto-fix most issues
bun run lint:fix

# If still failing, check the error messages and fix manually
```

#### ❌ Prettier Formatting Fails

```bash
# Problem: Code not properly formatted
# Solution: Auto-format all files
bun run format

# Format specific files
bunx prettier --write "path/to/file.tsx"
```

#### ❌ TypeScript Errors

```bash
# Problem: Type errors during build
# Solution: Check the error messages in terminal
bun run build

# Common fixes:
# - Add missing type definitions
# - Fix type mismatches
# - Update tsconfig.json if needed
```

#### ❌ Playwright Tests Failing

```bash
# Problem: E2E or component tests fail
# Solution: Run in UI mode to debug
bun run test:ui

# Update Playwright browsers
bunx playwright install --with-deps

# Run specific test
bun run test:e2e test/e2e/home.spec.ts
```

#### ❌ Pre-commit Hook Fails

```bash
# Problem: Commit blocked by pre-commit hook
# Solution: Fix the issues reported
bun run lint:fix
bun run format

# Then try committing again
git add .
git commit -m "your message"
```

#### ❌ CI Pipeline Fails

**Check the following:**

1. **Does it pass locally?**

   ```bash
   bun run check
   ```

2. **Are dependencies up to date?**

   ```bash
   bun install --frozen-lockfile
   ```

3. **Check CI logs** in GitHub Actions for specific errors

4. **Common CI-specific issues:**
   - Missing environment variables
   - Playwright browsers not installed
   - Lockfile out of sync

---

## 📊 Coverage Reports

### Generate Coverage

```bash
# Unit test coverage
bun run test:coverage

# View coverage report
open coverage/lcov-report/index.html
```

### Coverage Goals

| Metric     | Target | Current          |
| ---------- | ------ | ---------------- |
| Statements | > 80%  | Check SonarCloud |
| Branches   | > 75%  | Check SonarCloud |
| Functions  | > 80%  | Check SonarCloud |
| Lines      | > 80%  | Check SonarCloud |

---

## 🎓 Best Practices

### Writing Tests

1. **Unit Tests**
   - Test one thing at a time
   - Use descriptive test names
   - Follow AAA pattern (Arrange, Act, Assert)
   - Mock external dependencies

2. **Component Tests**
   - Test user interactions
   - Verify visual states
   - Check accessibility
   - Test edge cases

3. **E2E Tests**
   - Test critical user flows
   - Keep tests independent
   - Use data-testid for selectors
   - Handle async operations properly

### Code Quality

1. **Before Committing**
   - Run `bun run check`
   - Review your changes
   - Write meaningful commit messages
   - Update tests if needed

2. **During Development**
   - Fix ESLint warnings immediately
   - Keep functions small and focused
   - Add comments for complex logic
   - Use TypeScript types properly

3. **Code Reviews**
   - Check test coverage
   - Verify CI passes
   - Review SonarCloud report
   - Test locally before approving

---

## 📚 Additional Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Playwright Documentation](https://playwright.dev/)
- [ESLint Rules](https://eslint.org/docs/rules/)
- [Prettier Options](https://prettier.io/docs/en/options.html)
- [SonarCloud Docs](https://docs.sonarcloud.io/)
- [Husky Documentation](https://typicode.github.io/husky/)

---

<div align="center">

**Questions?** Open an issue or check the [main README](./README.md)

</div>
