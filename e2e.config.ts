import { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
   timeout: 70000,
   retries: 1,
   testDir: 'tests/e2e',
   use: {
      headless: true,
      viewport: { width: 1280, height: 720 },
      actionTimeout: 10000,
      ignoreHTTPSErrors: true,
      video: 'off',
      screenshot: 'off',
   },
   projects: [
      {
         name: 'Firefox',
         use: {
            browserName: 'firefox',
            launchOptions: { firefoxUserPrefs: { 'security.tls.version.min': 1 } },
         },
      },
   ],
};

export default config;
