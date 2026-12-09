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
  mattina: 'Ti alleni soprattutto la mattina, prima di iniziare la giornata.',
  pranzo: 'Ti alleni soprattutto all’ora di pranzo, in mezzo alla giornata.',
  pomeriggio: 'Ti alleni soprattutto il pomeriggio, quando la giornata ha già fatto il suo corso.',
  sera: 'Ti alleni soprattutto la sera, per chiudere la giornata.',
};

export const LIVELLI = [
  { da: 100, nome: 'Colonna di Lume', testo: 'Più di cento giorni in un anno. In sala sei una presenza fissa.' },
  { da: 50, nome: 'Instancabile', testo: 'Almeno cinquanta giorni in un anno: in media più di uno a settimana.' },
  { da: 25, nome: 'Costante', testo: 'Almeno venticinque giorni in un anno: circa una volta ogni due settimane.' },
  { da: 0, nome: 'In ripartenza', testo: 'Ogni ingresso conta. Nel 2027 puoi fare ancora di più.' },
];
const livello = (g: number) => LIVELLI.find((l) => g >= l.da)!;

const SOTTO_GIORNI = (g: number) =>
  g >= 100 ? 'Più di cento giorni: Lume è ormai un’abitudine.'
  : g >= 50 ? 'In media più di un giorno a settimana.'
  : g >= 25 ? 'Circa una volta ogni due settimane.'
  : 'Ogni volta che sei venuto conta.';

export function slide(d: DatiWrapped): Slide[] {
  const s: Slide[] = [];
  s.push({ chip: 'Il tuo 2026 a Lume', titolo: 'Ciao ' + (d.nome || 'a te') + ', ecco il tuo anno', testo: 'Abbiamo contato quante volte ti sei allenato nel 2026.', tono: 'a' });
  s.push({ chip: 'Quante volte', titolo: 'Giorni in cui sei venuto a Lume', numero: String(d.giorni), testo: 'giorni diversi nel 2026. ' + SOTTO_GIORNI(d.giorni), tono: 'b' });
  if (d.top && d.top <= 50) s.push({ chip: 'Tra i soci', titolo: 'Sei nel top ' + d.top + '%', testo: 'Tra gli iscritti Lume che si sono allenati più spesso nel 2026. Complimenti!', tono: 'c', viz: { t: 'bar', v: 100 - d.top } });
  if (d.mese) s.push({ chip: 'Il tuo momento', titolo: 'Il tuo mese migliore è stato ' + MESI[d.mese], numero: String(d.mese_giorni), testo: 'giorni in cui sei venuto a Lume in quel mese.', tono: 'a' });
  if (d.striscia && d.striscia >= 3) s.push({ chip: 'Costanza', titolo: 'Settimane consecutive', numero: String(d.striscia), testo: 'La tua serie più lunga di settimane di fila con almeno un allenamento.', tono: 'b' });
  if (d.dow) s.push({ chip: 'Il tuo rito', titolo: 'Il giorno in cui vieni più spesso: ' + GIORNI[d.dow], testo: d.fascia ? FASCIA[d.fascia] : 'È il giorno della settimana in cui ti alleni di più.', tono: 'c', viz: { t: 'week', v: d.dow } });
  if (d.corso) s.push({ chip: 'I tuoi corsi', titolo: 'Il tuo corso preferito', numero: String(d.corso_n), testo: (d.corso_n === 1 ? 'volta' : 'volte') + ' a ' + d.corso + '. In tutto hai frequentato ' + d.corsi + (d.corsi === 1 ? ' corso.' : ' corsi diversi.'), tono: 'a' });
  if (d.sede) s.push(d.nsedi && d.nsedi > 1
    ? { chip: 'Le tue sedi', titolo: 'Hai frequentato ' + d.nsedi + ' sedi', testo: 'Quella dove sei venuto di più è ' + SEDI[d.sede] + '.', tono: 'b' }
    : { chip: 'La tua sede', titolo: SEDI[d.sede] || 'Lume', testo: 'Ti sei allenato sempre qui. Nel 2027 puoi provare anche le altre sedi.', tono: 'b' });
  const L = livello(d.giorni);
  s.push({ chip: 'Il tuo livello', titolo: L.nome, testo: L.testo, tono: 'c', viz: { t: 'liv', v: LIVELLI.length - 1 - LIVELLI.indexOf(L) } });
  return s;
}
