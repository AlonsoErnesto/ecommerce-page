// eslint.config.mjs
import { defineConfig, globalIgnores } from 'eslint/config'
import next from 'eslint-config-next'
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

import unicorn from 'eslint-plugin-unicorn'
import sonarjs from 'eslint-plugin-sonarjs'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import prettierConfig from 'eslint-config-prettier'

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
    plugins: {
    },
  },

  // React hooks y refresh
  {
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

  // Integración con Prettier (desactiva reglas que chocan con Prettier)
  prettierConfig,

  // Ignora carpetas estándar
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'dist/**',
    'node_modules/**',
    'next-env.d.ts',
  ]),
])
