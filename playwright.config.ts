import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './test/e2e',
  timeout: 30_000,

  use: {
    baseURL: 'http://localhost:3002',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },

  webServer: {
    command: 'bun run start -- -p 3002',
    url: 'http://localhost:3002',
    reuseExistingServer: true,
    env: {
      SKIP_AUTH: 'true',
    },
  },

  reporter: [['html'], ['list']],
})
