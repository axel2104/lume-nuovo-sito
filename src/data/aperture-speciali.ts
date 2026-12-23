// Aperture nei giorni festivi, date precise compilate dalla direzione (22/12/2026). Le date che mancano non sono decise:
// non vanno dedotte dall'orario normale. Chiavi = id dei centri in src/content/centri.
const prefestivo = {
  macerata: '06:00 – 19:00',
  montecassiano: '07:00 – 18:00 · piscina fino alle 15:00',
  urban: '07:00 – 18:00',
  piediripa: '07:00 – 18:00',
};
const MACERATA_FESTIVO = '07:00 – 19:00';
const festaDicembre = { macerata: MACERATA_FESTIVO, montecassiano: 'Chiuso', urban: 'Chiuso', piediripa: 'Chiuso' };

// 1, 2 e 6 gennaio: 2 gennaio solo Montecassiano; per l'1 e il 6 Val di Chienti non ha ancora comunicato gli orari.
export const APERTURE_SPECIALI: Record<string, Partial<Record<string, string>>> = {
  '2026-12-24': { ...prefestivo, piediripa: '07:00 – 19:00' },
  '2026-12-25': festaDicembre,
  '2026-12-26': festaDicembre,
  '2026-12-27': { macerata: MACERATA_FESTIVO, urban: 'Chiuso' },
  '2026-12-31': prefestivo,
  '2027-01-01': { macerata: MACERATA_FESTIVO, montecassiano: 'Chiuso', urban: 'Chiuso', piediripa: 'Chiuso' },
  '2027-01-02': { montecassiano: '08:00 – 18:00 · piscina chiusa' },
  '2027-01-06': { macerata: MACERATA_FESTIVO, montecassiano: 'Chiuso', urban: 'Chiuso' },
};
