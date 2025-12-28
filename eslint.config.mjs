// eslint.config.mjs
import next from 'eslint-config-next'
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import { defineConfig } from 'eslint/config'

import prettierConfig from 'eslint-config-prettier'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import sonarjs from 'eslint-plugin-sonarjs'
import unicorn from 'eslint-plugin-unicorn'

// defineConfig acepta un array de configuraciones en flat format
export default defineConfig([
  // Mantener lo provisto por eslint-config-next (base + core web vitals + TS)
  ...next,
  ...nextCoreWebVitals,
  ...nextTs,

  // Reglas de calidad: Unicorn
  {
    plugins: {
      unicorn,
    },
    // incorpora la config recomendada de unicorn
    ...unicorn.configs?.recommended,
  },

  // SonarJS (usa su configuración recomendada)
  sonarjs.configs ? sonarjs.configs.recommended : {},

  // simple-import-sort (orden de imports)
  {
    plugins: {
      'simple-import-sort': simpleImportSort,
    },
    rules: {
      // Reglas autofix para ordenar imports/exports
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
    },
  },

  {
    plugins: {},
  },

  // React hooks y refresh
  {
    files: ['**/*.tsx', '**/*.ts'],
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
  {
    files: ['**/*layout.tsx', '**/*page.tsx'],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },

  // Integración con Prettier (desactiva reglas que chocan con Prettier)
  prettierConfig,

  // Ignora carpetas estándar
  // Ignora carpetas estándar
  {
    ignores: [
      '.next/**',
      'out/**',
      'build/**',
      'dist/**',
      'node_modules/**',
      'next-env.d.ts',
      'lib/**',
      'public/**',
      'styles/**',
      'eslint.config.mjs',
      '.lintstagedrc.mjs',
      '.husky',
      'playwright/.cache/**',
      'playwright-report/**',
      'test-results/**',
    ],
  },
])
