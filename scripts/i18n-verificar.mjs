/**
 * Lista os textos do site que ainda não têm tradução em inglês, francês ou chinês (e hindi na Índia-Brasil).
 * Uso: npm run build && npm run i18n:verificar   (opção --json grava o que falta em i18n-faltando.json)
 * Precisa do Playwright (npx playwright) para abrir as páginas geradas em dist/.
 */
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

// Playwright do projeto ou o instalado globalmente.
const { chromium } = await import('playwright').catch(() =>
  createRequire(join(execSync('npm root -g').toString().trim(), 'x'))('playwright'),
);

const DIST = resolve('dist');
const PAGINAS = ['/', '/parintins/', '/parintins/bois/', '/global-hospitality/', '/monaco/', '/gp-sao-paulo/', '/india-brasil/', '/feijoada/', '/creditos/'];
/** Páginas que também têm hindi. */
const COM_HINDI = new Set(['/india-brasil/']);
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };

const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  try {
    const buf = await readFile(join(DIST, p));
    res.writeHead(200, { 'content-type': TIPOS[extname(p)] ?? 'application/octet-stream' });
    res.end(buf);
  } catch {
    res.writeHead(404).end();
  }
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}`;

const textos = JSON.parse(await readFile('src/i18n/textos.json', 'utf8'));
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const dic = new Map(textos.map((e) => [norm(e.pt) + (e.trechos ? '§' + e.trechos : ''), e]));

const browser = await chromium.launch();
const page = await browser.newPage();
const faltando = new Map();
const partesErradas = [];
for (const p of PAGINAS) {
  await page.goto(base + p, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__i18n);
  const blocos = await page.evaluate(() => window.__i18n.coletar());
  const linguas = COM_HINDI.has(p) ? ['en', 'fr', 'zh', 'hi'] : ['en', 'fr', 'zh'];
  for (const b of blocos) {
    const e = dic.get(b.pt + '§' + b.partes.length) ?? dic.get(b.pt);
    if (!e || linguas.some((l) => !e[l])) {
      if (!faltando.has(b.pt)) faltando.set(b.pt, { pt: b.pt, ...(b.partes.length > 1 ? { partes: b.partes } : {}), pagina: p });
      continue;
    }
    for (const l of linguas) {
      const n = Array.isArray(e[l]) ? e[l].length : 1;
      if (b.partes.length > 1 && n !== b.partes.length) partesErradas.push(`${l} [${n}≠${b.partes.length}] ${b.pt}`);
    }
  }
}
await browser.close();

// Mensagens do WhatsApp (src/config/site.ts) e frases dos scripts, que não estão no HTML.
// Só inglês e francês: em chinês e hindi a mensagem sai em inglês, para o Francês ler.
const config = await readFile('src/config/site.ts', 'utf8');
const frasesConfig = [
  config.match(/WHATSAPP_TEMPLATE = '([^']+)'/)[1],
  ...[...config.matchAll(/^\s+\w+: '([^']+)',$/gm)].map((m) => m[1]),
  ...[...config.matchAll(/\['\w+', '([^']+)'\]/g)].map((m) => m[1]),
  'Indicação:',
];
for (const pt of frasesConfig) {
  const e = dic.get(norm(pt));
  if ((!e || !e.en || !e.fr) && !faltando.has(pt)) faltando.set(pt, { pt, pagina: 'src/config/site.ts', so: ['en', 'fr'] });
}
server.close();

const lista = [...faltando.values()];
if (process.argv.includes('--json')) await writeFile('i18n-faltando.json', JSON.stringify(lista, null, 1));
for (const f of lista) console.log(`${f.pagina}\t${f.partes ? JSON.stringify(f.partes) : f.pt}`);
for (const e of partesErradas) console.log('TRECHOS ' + e);
console.log(`\n${lista.length} texto(s) sem tradução, ${partesErradas.length} com número de trechos diferente.`);
process.exit(lista.length || partesErradas.length ? 1 : 0);
