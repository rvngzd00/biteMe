import {defineConfig} from '@playwright/test'
const baseURL = 'http://127.0.0.1:4197'
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  use: {baseURL, viewport:{width:1440,height:900}, trace:'retain-on-failure'},
  webServer: {command:'npm run preview -- --port 4197', url:baseURL, reuseExistingServer:true},
  projects: ['chromium','webkit'].map(browserName => ({name:browserName, use:{browserName}})),
  workers:2,
  reporter:'list',
  timeout:45000,
})
