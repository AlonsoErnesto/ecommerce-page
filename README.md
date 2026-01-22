<div align="center">

# 🚀 My App

**A modern, high-performance Next.js application built with cutting-edge technologies**

[![CI](https://github.com/AlonsoErnesto/ecommerce-page/actions/workflows/ci.yml/badge.svg)](https://github.com/AlonsoErnesto/ecommerce-page/actions/workflows/ci.yml)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=AlonsoErnesto_ecommerce-page&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=AlonsoErnesto_ecommerce-page)
[![Code Coverage](https://sonarcloud.io/api/project_badges/measure?project=AlonsoErnesto_ecommerce-page&metric=coverage)](https://sonarcloud.io/summary/new_code?id=AlonsoErnesto_ecommerce-page)
[![Maintainability Rating](https://sonarcloud.io/api/project_badges/measure?project=AlonsoErnesto_ecommerce-page&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=AlonsoErnesto_ecommerce-page)
[![Security Rating](https://sonarcloud.io/api/project_badges/measure?project=AlonsoErnesto_ecommerce-page&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=AlonsoErnesto_ecommerce-page)

[Features](#-features) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [Development](#-development) • [Testing](./TESTING.md)

</div>

---

## 📋 Overview

My App is a production-ready Next.js application featuring modern UI components, comprehensive testing, and enterprise-grade code quality standards. Built with performance and developer experience in mind.

## ✨ Features

- ⚡ **Blazing Fast** - Built with Next.js 16 and Turbopack for optimal performance
- 🎨 **Modern UI** - Beautiful components with Tailwind CSS 4 and Framer Motion animations
- 🧪 **Fully Tested** - Comprehensive test coverage with Jest, Playwright E2E, and Component Testing
- 🔒 **Type Safe** - Full TypeScript support with strict type checking
- 📦 **Optimized Bundles** - Automatic bundle analysis and size monitoring
- 🎯 **Code Quality** - ESLint, Prettier, SonarCloud, and pre-commit hooks
- 🚀 **CI/CD Ready** - Automated testing, linting, and deployment workflows
- ♿ **Accessible** - Built with accessibility best practices using Headless UI

## 🛠 Tech Stack

### Core

- **Framework:** [Next.js 16](https://nextjs.org/) with App Router
- **Runtime:** [Bun](https://bun.sh/) for ultra-fast package management
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)

### UI & Animation

- **Components:** [Headless UI](https://headlessui.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)

### Testing & Quality

- **Unit Testing:** [Jest](https://jestjs.io/) with React Testing Library
- **E2E Testing:** [Playwright](https://playwright.dev/)
- **Component Testing:** Playwright Component Testing
- **Linting:** ESLint with SonarJS, Unicorn, and custom rules
- **Formatting:** Prettier with auto-import sorting
- **Code Analysis:** [SonarCloud](https://sonarcloud.io/)
- **Pre-commit:** Husky + lint-staged

### DevOps

- **CI/CD:** GitHub Actions
- **Bundle Analysis:** Next.js Bundle Analyzer + Webpack Bundle Analyzer
- **Version Control:** Git with conventional commits

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) >= 1.0.0
- Node.js >= 20.x (for compatibility)
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/AlonsoErnesto/ecommerce-page.git
cd my-app

# Install dependencies (frozen lockfile for consistency)
bun install --frozen-lockfile

# Install Playwright browsers (for testing)
bunx playwright install --with-deps
```

### Running Locally

```bash
# Start development server with Turbopack
bun run dev

# Open http://localhost:3000 in your browser
```

### Building for Production

```bash
# Create optimized production build
bun run build

# Start production server
bun run start
```

## 💻 Development

### Available Scripts

| Command                | Description                                           |
| ---------------------- | ----------------------------------------------------- |
| `bun run dev`          | Start development server with Turbopack               |
| `bun run build`        | Create production build                               |
| `bun run start`        | Start production server                               |
| `bun run lint`         | Run ESLint (fails on warnings)                        |
| `bun run lint:fix`     | Auto-fix ESLint issues                                |
| `bun run format`       | Format code with Prettier                             |
| `bun run format:check` | Check code formatting                                 |
| `bun run test`         | Run all tests (E2E + Component)                       |
| `bun run test:unit`    | Run Jest unit tests                                   |
| `bun run test:e2e`     | Run Playwright E2E tests                              |
| `bun run test:ct`      | Run Playwright component tests                        |
| `bun run test:ui`      | Open Playwright UI mode                               |
| `bun run analyze`      | Analyze bundle size                                   |
| `bun run check`        | Run all quality checks (lint + build + format + test) |

### Development Workflow

1. **Create a feature branch**

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Write code following our style guide
   - Add tests for new features
   - Update documentation as needed

3. **Run quality checks locally**

   ```bash
   bun run lint          # Check for code issues
   bun run format:check  # Verify formatting
   bun run build         # Ensure it builds
   bun run test          # Run all tests
   ```

4. **Commit your changes**

   ```bash
   git add .
   git commit -m "feat: your feature description"
   ```

   > Pre-commit hooks will automatically run lint and format checks

5. **Push and create a Pull Request**
   ```bash
   git push origin feature/your-feature-name
   ```

### Code Quality Standards

Our codebase maintains high quality through multiple layers:

- **ESLint** - Enforces code style, best practices, and catches bugs
- **Prettier** - Ensures consistent code formatting
- **TypeScript** - Provides type safety and better IDE support
- **Husky** - Runs pre-commit hooks to prevent bad commits
- **SonarCloud** - Analyzes code quality, security, and technical debt
- **GitHub Actions** - Automated CI/CD pipeline

See [TESTING.md](./TESTING.md) for detailed testing and quality documentation.

## 📦 Bundle Optimization

We monitor bundle size to ensure optimal performance:

```bash
# Analyze bundle with visual report
bun run analyze

# Check bundle size limits
bun run bundle-check
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure:

- All tests pass
- Code is properly formatted
- ESLint shows no errors or warnings
- Bundle size remains within limits

## 📄 License

This project is private and proprietary.

## 🙏 Acknowledgments

Built with ❤️ using modern web technologies and best practices.

---

<div align="center">

**[Documentation](./docs)** • **[Testing Guide](./TESTING.md)** • **[Report Bug](https://github.com/AlonsoErnesto/ecommerce-page/issues)** • **[Request Feature](https://github.com/AlonsoErnesto/ecommerce-page/issues)**

</div>
