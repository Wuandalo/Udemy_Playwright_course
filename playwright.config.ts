import { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
   timeout: 6000,
   retries: 2,
   testDir: 'tests/',
   use: {
      headless: true,
      viewport: { width: 1280, height: 720 },
      actionTimeout: 15000,
      ignoreHTTPSErrors: true,
      video: 'on-first-retry',
      //É possível configurar screenshot de varias formas, so para testes falhados, etc
      screenshot: 'on-first-failure',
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
