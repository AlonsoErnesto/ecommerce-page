import type { Config } from 'jest'

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',

  // Donde vivirá nuestros tests
  testMatch: ['**/__tests__/**/*.test.ts?(x)', '<rootDir>/test/unit/**/*.test.ts?(x)'],
  testPathIgnorePatterns: ['<rootDir>/test/e2e', '<rootDir>/playwright'],

  moduleNameMapper: {
    // Soporte para imports absolutos de Next.js
    '^@/(.*)$': '<rootDir>/$1',

    // Mock de estilos y assets:
    '^.+\\.(css|scss|sass)$': 'identity-obj-proxy',
  },

  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],

  extensionsToTreatAsEsm: ['.ts', '.tsx'],

  // Para evitar problemas con ESM
  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        useESM: true,
        tsconfig: 'tsconfig.json',
      },
    ],
  },

  // Solo cubrir código relevante:
  collectCoverageFrom: ['app/**/*.{ts,tsx}', 'components/**/*.{ts,tsx}', '!**/*.d.ts'],

  coverageDirectory: 'coverage',
}

export default config
