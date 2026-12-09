// Captura una imagen de cada ejemplo para las tarjetas (public/previews/*.jpg).
// Uso: node scripts/capturar-previews.cjs  (requiere Playwright)
const { chromium } = require('playwright');
const { readdirSync } = require('node:fs');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');
(async () => {
  const root = join(__dirname, '..');
  const dir = join(root, 'public', 'ejemplos');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 }, deviceScaleFactor: 1 });
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.html'))) {
    await page.goto(pathToFileURL(join(dir, f)).href);
    await page.screenshot({ path: join(root, 'public', 'previews', f.replace('.html', '.jpg')), type: 'jpeg', quality: 72 });
  }
  await browser.close();
  console.log('ok');
})();
