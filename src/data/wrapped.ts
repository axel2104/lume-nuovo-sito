/** Testi del "Il tuo 2026 a Lume". Modifica solo qui: la pagina si compone da questi campi. */
export interface DatiWrapped {
  nome: string; giorni: number; top?: number;
  mese?: number; mese_giorni?: number; striscia?: number;
  dow?: number; dow_n?: number; fascia?: 'mattina' | 'pranzo' | 'pomeriggio' | 'sera';
  sede?: number; nsedi?: number; corsi?: number; corso?: string; corso_n?: number;
}
export interface Slide { chip: string; titolo: string; numero?: string; testo?: string; tono: 'a' | 'b' | 'c'; viz?: { t: 'week'; v: number } | { t: 'liv'; v: number } | { t: 'bar'; v: number } }

export const MESI = ['', 'gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
export const GIORNI = ['', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato', 'domenica'];
export const SEDI: Record<number, string> = { 1: 'Lume Macerata', 2: 'Lume Montecassiano', 3: 'Lume Urban', 4: 'Lume Val di Chienti' };
const FASCIA: Record<string, string> = {
  mattina: 'Sei un tipo da mattina presto: quando gli altri dormono, tu hai già finito.',
  pranzo: 'La pausa pranzo è il tuo momento: il corpo prima, il resto dopo.',
  pomeriggio: 'Il pomeriggio è il tuo turno: stacchi dalla giornata e ti ricarichi.',
  sera: 'Sei un animale da sera: chiudi la giornata allenandoti, e si vede.',
};

export const LIVELLI = [
  { da: 100, nome: 'Colonna di Lume', testo: 'Più di cento giorni. Per noi sei di casa, e chi ti incontra in sala si allena meglio.' },
  { da: 50, nome: 'Instancabile', testo: 'Praticamente un giorno su sei. Qui non si scherza, e i risultati arrivano.' },
  { da: 25, nome: 'Costante', testo: "Più di una volta ogni due settimane, per tutto l'anno. È questo ritmo che cambia le cose." },
  { da: 0, nome: 'In ripartenza', testo: 'Ogni ingresso conta. Il 2027 è il momento giusto per farne molti di più.' },
];
const livello = (g: number) => LIVELLI.find((l) => g >= l.da)!;

const SOTTO_GIORNI = (g: number) =>
  g >= 100 ? 'Più di cento volte: Lume è diventato un’abitudine, e di quelle belle.'
  : g >= 50 ? 'Praticamente un giorno ogni sei. Un ritmo da veri costanti.'
  : g >= 25 ? 'Più di una volta ogni due settimane. Il ritmo giusto per vedere i cambiamenti.'
  : 'Ogni ingresso è stato una scelta. Ed è quello che conta.';

export function slide(d: DatiWrapped): Slide[] {
  const s: Slide[] = [];
  s.push({ chip: 'Il tuo 2026 a Lume', titolo: 'Allaccia le cinture, ' + (d.nome || 'campione'), testo: 'Abbiamo fatto due conti sul tuo anno.', tono: 'a' });
  s.push({ chip: 'Quante volte', titolo: 'Hai varcato la porta di Lume', numero: String(d.giorni), testo: 'giorni diversi nel 2026. ' + SOTTO_GIORNI(d.giorni), tono: 'b' });
  if (d.top && d.top <= 50) s.push({ chip: 'Tra i soci', titolo: 'Sei nel top ' + d.top + '%', testo: 'Degli iscritti Lume che si sono allenati più spesso quest’anno. Complimenti vero.', tono: 'c', viz: { t: 'bar', v: 100 - d.top } });
  if (d.mese) s.push({ chip: 'Il tuo momento', titolo: 'Il tuo mese migliore: ' + MESI[d.mese], numero: String(d.mese_giorni), testo: 'giorni passati da noi. Quando ingrani, non ti ferma nessuno.', tono: 'a' });
  if (d.striscia && d.striscia >= 3) s.push({ chip: 'Costanza', titolo: 'Settimane di fila', numero: String(d.striscia), testo: 'La striscia più lunga senza saltare una settimana. La parte difficile è questa, e tu l’hai fatta.', tono: 'b' });
  if (d.dow) s.push({ chip: 'Il tuo rito', titolo: 'Il tuo giorno fisso: il ' + GIORNI[d.dow], testo: d.fascia ? FASCIA[d.fascia] : 'Un appuntamento che ormai nessuno ti toglie.', tono: 'c', viz: { t: 'week', v: d.dow } });
  if (d.corso) s.push({ chip: 'I tuoi corsi', titolo: d.corso, numero: String(d.corsi), testo: 'corsi frequentati nel 2026. Il tuo preferito è stato ' + d.corso + ', ' + d.corso_n + ' volte.', tono: 'a' });
  if (d.sede) s.push(d.nsedi && d.nsedi > 1
    ? { chip: 'Le tue sedi', titolo: 'Hai girato ' + d.nsedi + ' sedi', testo: 'La tua preferita: ' + SEDI[d.sede] + '. Hai capito che Lume è più di un posto solo.', tono: 'b' }
    : { chip: 'La tua sede', titolo: SEDI[d.sede] || 'Lume', testo: 'La tua casa per tutto l’anno. Nel 2027 prova anche le altre: l’accesso Open ti aspetta.', tono: 'b' });
  const L = livello(d.giorni);
  s.push({ chip: 'Il tuo livello', titolo: L.nome, testo: L.testo, tono: 'c', viz: { t: 'liv', v: LIVELLI.length - 1 - LIVELLI.indexOf(L) } });
  return s;
}
