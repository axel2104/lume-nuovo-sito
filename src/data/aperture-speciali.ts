// Aperture nei giorni festivi, date precise compilate dalla direzione (22/12/2026). Le date che mancano non sono decise:
// non vanno dedotte dall'orario normale. Chiavi = id dei centri in src/content/centri.
const tutti = (v: string) => ({ macerata: v, montecassiano: v, urban: v, piediripa: v });
const soloMacerata = { macerata: '07:00 – 18:00', montecassiano: 'Chiuso', urban: 'Chiuso', piediripa: 'Chiuso' };

export const APERTURE_SPECIALI: Record<string, Record<string, string>> = {
  '2026-12-24': tutti('07:00 – 18:00'),
  '2026-12-25': soloMacerata,
  '2026-12-26': soloMacerata,
  '2026-12-31': tutti('07:00 – 18:00'),
};
