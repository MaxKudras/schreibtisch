// Lädt Playwright – lokal installiert oder global (Cloud-Container hat es vorinstalliert).
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright'); } catch {
  console.error('Playwright fehlt. Lokal: `npm i -D playwright && npx playwright install chromium`');
  process.exit(2);
}
export const { chromium } = pw;
