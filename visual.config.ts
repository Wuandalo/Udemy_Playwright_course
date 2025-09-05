import { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
   timeout: 6000,
   retries: 0,
   testDir: 'tests/visual',
   use: {
      headless: true,
      viewport: { width: 1280, height: 720 },
      actionTimeout: 15000,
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
