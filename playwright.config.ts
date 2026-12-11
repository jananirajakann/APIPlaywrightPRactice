import { defineConfig, devices } from '@playwright/test';
import { config as loadEnv } from 'dotenv';
import path from 'node:path';

const apiEnvironment = process.env.API_ENV ?? 'demo';
const envFile = path.resolve(__dirname, 'env-files', `.env.${apiEnvironment}`);
const { error } = loadEnv({ path: envFile });
if (error) {
  throw error;
}

const baseURL = process.env.BASE_URL;
if (!baseURL) {
  throw new Error(`BASE_URL is missing from ${envFile}`);
}

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
import dotenv from 'dotenv';//janani
dotenv.config({ 
  path: process.env.ENV_NAME ? `./env-files/.env.${process.env.ENV_NAME}` :`/env-files/.env.qa`
  });
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* API request settings shared by all tests. */
  use: {
    baseURL,
    extraHTTPHeaders: {
      Accept: 'application/json',
    },
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  projects: [
 // { name: 'api' },
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
  },
  {
    name: 'firefox',
    use: { ...devices['Desktop Firefox'] },
  },
],
});
