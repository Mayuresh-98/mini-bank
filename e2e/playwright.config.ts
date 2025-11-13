import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: 'http://localhost:4200',
    headless: false,
  },
  projects: [
    {
      name: 'chromium',
      use: {
        launchOptions: {
          slowMo: 1000 // 500ms delay between actions
        }
      }
    }
  ]
});
