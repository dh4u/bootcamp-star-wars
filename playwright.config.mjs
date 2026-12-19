import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    browserName: 'chromium',
    launchOptions: process.env.PLAYWRIGHT_CHROME_PATH
      ? { executablePath: process.env.PLAYWRIGHT_CHROME_PATH }
      : {}
  },
  webServer: [
    { command: 'node e2e/fixture-server.cjs', url: 'http://127.0.0.1:4174/api/people/', reuseExistingServer: false },
    {
      command: 'npm run build && npm start',
      url: 'http://127.0.0.1:4173',
      reuseExistingServer: false,
      timeout: 180000,
      env: { NODE_ENV: 'production', PORT: '4173', NEXT_PUBLIC_STAR_WARS_API_BASE_URL: 'http://127.0.0.1:4174/api' }
    }
  ]
})
