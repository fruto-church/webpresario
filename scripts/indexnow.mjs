// Envía a IndexNow (Bing, Yandex, Seznam, Naver...) las URLs de guías, ideas y prompts
// que cambiaron en el último push a main. Google NO usa IndexNow.
import { execSync } from 'node:child_process';
const KEY = '032e9c3333189f416d9a681b06a3032f';
const HOST = 'webpresario.co';
const BASE = `https://${HOST}`;
const SECTORES = ['restaurantes', 'contratistas', 'inmobiliarias', 'barberias'];
const [before, after] = process.argv.slice(2);
const range = before && !/^0+$/.test(before) ? `${before} ${after}` : `${after}~1 ${after}`;
const files = execSync(`git diff --name-only --diff-filter=AM ${range}`).toString().split('\n').filter(Boolean);
const urls = new Set();
for (const f of files) {
  const g = f.match(/^content\/guias\/([^_/][^/]*)\.md$/);
  if (g) { urls.add(`${BASE}/guias/${g[1]}`); urls.add(`${BASE}/guias`); }
  const e = f.match(/^content\/explorador\/([^_/][^/]*)\.md$/);
  if (e) { urls.add(`${BASE}/explorador/${e[1]}`); urls.add(`${BASE}/explorador`); }
}
// Los prompts viven en lib/prompts.ts: si cambia, se avisa de cada prompt que cambió.
if (files.includes('lib/prompts.ts')) {
  const diff = execSync(`git diff -U0 ${range} -- lib/prompts.ts`).toString();
  const actual = execSync(`git show ${after}:lib/prompts.ts`).toString().split('\n');
  const cambiadas = [...diff.matchAll(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/gm)]
    .flatMap((m) => { const ini = +m[1], n = m[2] === undefined ? 1 : +m[2]; return Array.from({ length: n }, (_, i) => ini + i); });
  for (const linea of cambiadas) {
    let sector, slug;
    for (let i = linea - 1; i >= 0 && !(sector && slug); i--) {
      const t = actual[i] || '';
      if (!slug) { const m = t.match(/^\s*slug: '([^']+)'/); if (m) slug = m[1]; }
      if (slug && !sector) { const m = t.match(/^\s*sector: '([^']+)'/); if (m) sector = m[1]; }
      if (/^\s*\{\s*$/.test(t) && slug) break;
    }
    if (sector && slug && SECTORES.includes(sector)) { urls.add(`${BASE}/prompts/${sector}/${slug}`); urls.add(`${BASE}/prompts/${sector}`); }
  }
  urls.add(`${BASE}/prompts`);
}
if (urls.size) { urls.add(`${BASE}/`); urls.add(`${BASE}/llms.txt`); urls.add(`${BASE}/llms-full.txt`); }
const urlList = [...urls];
console.log('URLs:', urlList.length ? urlList.join('\n') : '(ninguna)');
if (!urlList.length) process.exit(0);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${BASE}/${KEY}.txt`, urlList }),
});
console.log('IndexNow respondió', res.status, await res.text());
if (res.status >= 400) process.exit(1);
