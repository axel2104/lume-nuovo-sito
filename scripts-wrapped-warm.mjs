// Riscalda la cache CDN: apre ogni pagina Wrapped finché risponde 200 e non è «Link non valido».
// Uso: node scripts-wrapped-warm.mjs codici.txt   (un codice per riga: select codice from crm_wrapped)
// Non conta visite: lo fa solo /api/wrapped-visto dal browser.
import { readFileSync } from 'node:fs';
const codici = readFileSync(process.argv[2], 'utf8').split(/\s+/).filter((c) => /^[0-9a-f]{16}$/.test(c));
const falliti = [];
let fatti = 0, i = 0;
async function una(c) {
  for (let t = 0; t < 4; t++) {
    try {
      const r = await fetch('https://lumefitness.it/wrapped/' + c, { signal: AbortSignal.timeout(30000) });
      const b = await r.text();
      if (r.ok && !b.includes('Link non valido')) return true;
    } catch { /* riprova */ }
    await new Promise((s) => setTimeout(s, 1500 * (t + 1)));
  }
  return false;
}
async function lavora() {
  while (i < codici.length) {
    const c = codici[i++];
    if (!(await una(c))) falliti.push(c);
    await new Promise((s) => setTimeout(s, 150));
    if (++fatti % 500 === 0) console.log(fatti, '/', codici.length);
  }
}
await Promise.all(Array.from({ length: 2 }, lavora));
console.log(JSON.stringify({ totale: codici.length, falliti: falliti.length, esempi: falliti.slice(0, 5) }));
