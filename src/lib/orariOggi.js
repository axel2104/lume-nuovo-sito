// Orario di un centro in una data 'AAAA-MM-GG': prima le date speciali, poi l'orario della settimana.
// shortcut: nei festivi nazionali senza data speciale dice «Da confermare»; la Pasqua va aggiunta anno per anno.
const FESTIVI = ['01-01', '01-06', '04-25', '05-01', '06-02', '08-15', '11-01', '12-08', '12-25', '12-26'];
const PASQUE = ['2027-03-28', '2027-03-29'];

export function orarioDelGiorno(data, id, settimana, speciali) {
  const speciale = speciali[data]?.[id];
  if (speciale) return speciale;
  if (FESTIVI.includes(data.slice(5)) || PASQUE.includes(data)) return 'Da confermare';
  const giorno = new Date(data + 'T12:00:00Z').getUTCDay();
  return giorno === 0 ? settimana.domenica : giorno === 6 ? settimana.sabato : settimana.feriali;
}
