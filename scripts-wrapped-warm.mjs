// Riscalda la cache CDN: apre una volta ogni pagina Wrapped. Uso: node scripts-wrapped-warm.mjs codici.txt
// codici.txt = un codice per riga (select codice from crm_wrapped). Non conta visite: lo fa solo /api/wrapped-visto.
import { readFileSync } from 'node:fs';
const codici = readFileSync(process.argv[2], 'utf8').split(/\s+/).filter((c) => /^[0-9a-f]{16}$/.test(c));
let ok = 0, ko = 0, i = 0;
async function lavora() {
  while (i < codici.length) {
    const c = codici[i++];
    try { const r = await fetch('https://www.lumefitness.it/wrapped/' + c); (r.ok ? ok++ : ko++); await r.arrayBuffer(); } catch { ko++; }
    if ((ok + ko) % 250 === 0) console.log(ok + ko, '/', codici.length);
  }
}
await Promise.all(Array.from({ length: 8 }, lavora));
console.log({ ok, ko, totale: codici.length });
