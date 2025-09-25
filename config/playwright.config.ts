import { PlaywrightTestConfig, devices } from '@playwright/test';
import path from 'path';
import dotenv from 'dotenv';

// Read from environment-specific config
dotenv.config({
  path: path.resolve(__dirname, `.env.${process.env.ENV || 'dev'}`),
});

const config: PlaywrightTestConfig = {
  testDir: '../tests',
  timeout: 30000,
  expect: {
    timeout: 5000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  globalSetup: path.resolve(__dirname, './global-setup.ts'),
  reporter: [
    ['html'],
    ['allure-playwright'],
    ['list']
  ],
  use: {
    actionTimeout: 0,
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    trace: 'on-first-retry',
    video: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },
  ],
  outputDir: '../test-results/',
};

export default config;
