#!/usr/bin/env node
/**
 * Límite de texto de la capa principal: abre cada nivel de las dos rutas en 390x844 con "Profundizar" cerrado,
 * cuenta las palabras visibles en <main> y falla si alguna pantalla pasa de 40 (objetivo estricto: 25).
 *
 * Uso: npm run build && node scripts/limite-texto.mjs [--shots carpeta] [--max 40]
 * Requiere Playwright (PW_DIR, por defecto /tmp/pw) y Chrome (CHROME, por defecto /usr/bin/google-chrome).
 * Levanta su propio `vite preview` en el puerto 4179 y lo detiene al terminar.
 */
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';

const args = process.argv.slice(2);
const opt = (n, def) => (args.includes(n) ? args[args.indexOf(n) + 1] : def);
const MAX = Number(opt('--max', 40));
const OBJETIVO = 25;
const SHOTS = opt('--shots', null);
const PUERTO = 4179;
const BASE = `http://localhost:${PUERTO}/#`;
const require = createRequire(import.meta.url);
const { chromium } = require(`${process.env.PW_DIR ?? '/tmp/pw'}/node_modules/playwright`);

// CUADRE_DIST: carpeta ya construida (útil si otro `vite preview` del proyecto tiene el candado).
const servidor = spawn('npx', ['vite', 'preview', '--port', String(PUERTO), '--strictPort', '--bypass-lock', ...(process.env.CUADRE_DIST ? ['--outDir', process.env.CUADRE_DIST] : [])], { stdio: 'ignore', detached: true });
const detener = () => { try { process.kill(-servidor.pid, 'SIGTERM'); } catch { /* ya detenido */ } };
process.on('exit', detener);

async function esperar() {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(`http://localhost:${PUERTO}/`)).ok) return; } catch { /* aún no */ }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('vite preview no arrancó (¿corriste npm run build?)');
}

/** Se ejecuta en la página: palabras visibles dentro de <main> (con letras), sin <title>/<desc> de SVG ni texto oculto. */
const contar = () => {
  const main = document.querySelector('main');
  const w = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
  const palabras = [];
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    const el = n.parentElement;
    if (!el || el.closest('title, desc, script, style, [hidden], [aria-hidden="true"]:not(svg *), .solo-lector, .sr-solo')) continue;
    const cerrado = el.closest('details:not([open])');
    if (cerrado && !el.closest('summary')) continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    for (const t of n.textContent.split(/\s+/)) if (/\p{L}/u.test(t)) palabras.push(t);
  }
  return palabras;
};

let fallos = 0;
const filas = [];
try {
  await esperar();
  if (SHOTS) mkdirSync(SHOTS, { recursive: true });
  const b = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  const errores = [];
  p.on('pageerror', (e) => errores.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });

  const rutas = ['dependencia', 'empresa'];
  for (const ruta of rutas) {
    await p.goto(`${BASE}/ruta`);
    await p.evaluate((r) => localStorage.setItem('cuadre.perfilUsuario', JSON.stringify({ entorno: r })), ruta);
    await p.reload();
    await p.waitForSelector('.nodo-link');
    const enlaces = await p.$$eval('a.nodo-link', (as) => as.map((a) => a.getAttribute('href')));
    for (const href of enlaces) {
      await p.goto(`${BASE}${href.replace(/^#/, '')}`);
      await p.waitForSelector('.lienzo');
      await p.waitForTimeout(150);
      const abierto = await p.$$eval('#profundizar', (x) => x.length);
      const palabras = await p.evaluate(contar);
      const n = palabras.length;
      const nivel = href.split('/').pop();
      filas.push({ ruta, nivel, n, abierto: abierto > 0, texto: palabras.join(' ') });
      if (n > MAX || abierto) fallos++;
      if (SHOTS) await p.screenshot({ path: `${SHOTS}/${ruta}-${nivel}.png`, fullPage: true });
    }
  }
  // Pantallas nuevas (Agenda y Crédito), con y sin datos, con Profundizar/acordeones cerrados. Límite: MAX (40).
  const enDias = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
  const perfilBase = { nombre: 'Rosa', novenoDigito: 3, configurado: true, tamanoLetra: 'normal', recordatoriosPropios: [{ titulo: 'Entregar documentos', fecha: enDias(20), tipo: 'documento' }] };
  const extra = [
    { id: 'agenda sin datos', url: '/agenda', perfil: {} },
    { id: 'agenda dependencia', url: '/agenda', perfil: { ...perfilBase, entorno: 'dependencia' } },
    { id: 'agenda empresa RIMPE', url: '/agenda', perfil: { ...perfilBase, entorno: 'empresa', regimen: 'RIMPE Emprendedor', inicioRimpeEmprendedor: enDias(-1000), fechaPatente: enDias(25) } },
    { id: 'credito sin datos', url: '/credito' },
    { id: 'credito con datos', url: '/credito', sueldo: 900 },
    { id: 'credito comparando', url: '/credito', sueldo: 900, comparar: true },
    { id: 'credito sin tasa (Pichincha)', url: '/credito', sueldo: 900, pichincha: true },
  ];
  for (const e of extra) {
    await p.goto(`${BASE}/ruta`);
    await p.evaluate(([perfil, sueldo]) => {
      localStorage.clear();
      if (perfil) localStorage.setItem('cuadre.perfilUsuario', JSON.stringify(perfil));
      if (sueldo) localStorage.setItem('cuadre.sueldo', JSON.stringify({ sueldo, cargas: 0, gastos: [] }));
    }, [e.perfil ?? null, e.sueldo ?? 0]);
    await p.goto(`${BASE}${e.url}`);
    await p.reload();
    await p.waitForSelector('h1');
    if (e.comparar) {
      await p.click('button[aria-label="Comparar con otra oferta"]');
      await p.click('[role=group][aria-label*="oferta B"] button:has-text("JEP")');
    }
    if (e.pichincha) await p.click('button.cr-entidad:has-text("Pichincha")');
    await p.waitForTimeout(250);
    const palabras = await p.evaluate(contar);
    filas.push({ ruta: 'pantalla', nivel: e.id, n: palabras.length, abierto: false, texto: palabras.join(' ') });
    if (palabras.length > MAX) fallos++;
    if (SHOTS) await p.screenshot({ path: `${SHOTS}/${e.id.replace(/[^a-z0-9]+/gi, '-')}.png`, fullPage: true });
  }
  await b.close();
  for (const f of filas) {
    const obj = f.ruta === 'pantalla' ? MAX : OBJETIVO; // niveles: objetivo 25; Agenda y Crédito: 40
    const marca = f.n > MAX ? 'FALLA' : f.n > obj ? 'sobre objetivo' : 'ok';
    console.log(`${f.ruta.padEnd(11)} ${f.nivel.padEnd(28)} ${String(f.n).padStart(3)} palabras  ${marca}${f.abierto ? '  (Profundizar abierto)' : ''}`);
    if (args.includes('--detalle')) console.log(`    ${f.texto}`);
  }
  const max = Math.max(...filas.map((f) => f.n));
  console.log(`\nMáximo: ${max} palabras (límite ${MAX}, objetivo ${OBJETIVO}). Pantallas sobre el objetivo: ${filas.filter((f) => f.n > (f.ruta === 'pantalla' ? MAX : OBJETIVO)).length} de ${filas.length}.`);
  if (errores.length) { console.log('Errores de consola:', errores); fallos++; }
} catch (e) {
  console.error(e);
  fallos++;
} finally {
  detener();
}
process.exit(fallos ? 1 : 0);
