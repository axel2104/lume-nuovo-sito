/** Testi del "Il tuo 2026 in Lume". Modifica solo qui: la pagina si compone da questi campi. */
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
  mattina: 'Ti alleni soprattutto la mattina, prima di cominciare la giornata.',
  pranzo: 'Ti alleni soprattutto all’ora di pranzo, in mezzo alla giornata.',
  pomeriggio: 'Ti alleni soprattutto il pomeriggio.',
  sera: 'Ti alleni soprattutto la sera, per chiudere la giornata.',
};

export const LIVELLI = [
  { da: 100, nome: 'Colonna di Lume', testo: 'Almeno cento giorni in un anno, quasi due volte a settimana.' },
  { da: 50, nome: 'Instancabile', testo: 'Almeno cinquanta giorni in un anno, circa una volta a settimana.' },
  { da: 25, nome: 'Costante', testo: 'Almeno venticinque giorni in un anno, circa una volta ogni due settimane.' },
  { da: 0, nome: 'In crescita', testo: 'Ogni ingresso conta. Nel 2027 puoi fare ancora di più.' },
];
const livello = (g: number) => LIVELLI.find((l) => g >= l.da)!;

const SOTTO_GIORNI = (g: number) =>
  g >= 156 ? 'Più di tre volte a settimana: Lume è ormai un’abitudine.'
  : g >= 104 ? 'Più di due volte a settimana: Lume è ormai un’abitudine.'
  : g >= 100 ? 'Quasi due volte a settimana: Lume è ormai un’abitudine.'
  : g >= 50 ? 'Circa una volta a settimana.'
  : g >= 25 ? 'Circa una volta ogni due settimane.'
  : 'Ogni allenamento conta.';

export function slide(d: DatiWrapped): Slide[] {
  const s: Slide[] = [];
  s.push({ chip: 'Il tuo 2026 in Lume', titolo: (d.nome ? 'Ciao ' + d.nome + ', ecco il tuo anno' : 'Ecco il tuo anno'), testo: 'Abbiamo contato i tuoi giorni di allenamento nel 2026.', tono: 'a' });
  s.push({ chip: 'Quante volte', titolo: 'I tuoi giorni di allenamento a Lume', numero: String(d.giorni), testo: 'nel 2026. ' + SOTTO_GIORNI(d.giorni), tono: 'b' });
  if (d.top && d.top <= 50) s.push({ chip: 'Tra i soci', titolo: 'Sei nel top ' + d.top + '%', testo: 'Tra i soci che si sono allenati almeno 10 giorni nel 2026.', tono: 'c', viz: { t: 'bar', v: 100 - d.top } });
  if (d.mese) s.push({ chip: 'Il tuo momento', titolo: 'Il tuo mese migliore è stato ' + MESI[d.mese], numero: String(d.mese_giorni), testo: 'giorni di allenamento in quel mese.', tono: 'a' });
  if (d.striscia && d.striscia >= 3) s.push({ chip: 'Costanza', titolo: 'Settimane consecutive', numero: String(d.striscia), testo: 'La tua serie più lunga, con almeno un allenamento a settimana.', tono: 'b' });
  if (d.dow) s.push({ chip: 'Il tuo rito', titolo: 'Il giorno in cui vieni più spesso: ' + GIORNI[d.dow], testo: d.fascia ? FASCIA[d.fascia] : 'È il giorno della settimana in cui ti alleni di più.', tono: 'c', viz: { t: 'week', v: d.dow } });
  if (d.corso) s.push({ chip: 'I tuoi corsi', titolo: 'Il tuo corso preferito', numero: String(d.corso_n), testo: (d.corso_n === 1 ? 'volta' : 'volte') + ' a ' + d.corso + '. In tutto hai fatto ' + d.corsi + (d.corsi === 1 ? ' lezione.' : ' lezioni.'), tono: 'a' });
  if (d.sede) s.push(d.nsedi && d.nsedi > 1
    ? { chip: 'Le tue sedi', titolo: 'Hai frequentato ' + d.nsedi + ' sedi', testo: 'Quella dove vieni più spesso è ' + SEDI[d.sede] + '.', tono: 'b' }
    : { chip: 'La tua sede', titolo: SEDI[d.sede] || 'Lume', testo: 'Il tuo allenamento è sempre qui.', tono: 'b' });
  const L = livello(d.giorni);
  s.push({ chip: 'Il tuo livello', titolo: L.nome, testo: L.testo, tono: 'c', viz: { t: 'liv', v: LIVELLI.length - 1 - LIVELLI.indexOf(L) } });
  return s;
}
