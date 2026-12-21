// Captura una imagen de cada ejemplo para las tarjetas: public/previews/*.jpg (Open Graph)
// y public/previews/*.webp (la que se muestra en la página).
// Uso: node scripts/capturar-previews.cjs  (requiere Playwright)
const { chromium } = require('playwright');
const { readdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');
(async () => {
  const root = join(__dirname, '..');
  const dir = join(root, 'public', 'ejemplos');
  const browser = await chromium.launch();
  const webp = [];
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 }, deviceScaleFactor: 1 });
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.html'))) {
    await page.goto(pathToFileURL(join(dir, f)).href);
    await page.screenshot({ path: join(root, 'public', 'previews', f.replace('.html', '.jpg')), type: 'jpeg', quality: 72 });
    const png = (await page.screenshot({ type: 'png' })).toString('base64');
    webp.push([f.replace('.html', '.webp'), png]);
  }
  // Chromium convierte a WebP con canvas (Playwright no captura en WebP).
  const conv = await browser.newPage();
  for (const [name, png] of webp) {
    const dataUrl = await conv.evaluate(async (src) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const c = document.createElement('canvas');
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      c.getContext('2d').drawImage(img, 0, 0);
      return c.toDataURL('image/webp', 0.8);
    }, `data:image/png;base64,${png}`);
    writeFileSync(join(root, 'public', 'previews', name), Buffer.from(dataUrl.split(',')[1], 'base64'));
  }
  await browser.close();
  console.log('ok');
})();
