/**
 * Calendario di prenotazione: mese a sinistra (solo i giorni con orari liberi sono cliccabili), orari del giorno a destra,
 * poi conferma. Stessa idea del Calendar di shadcn: react-day-picker + stile nostro (il sito non usa Tailwind).
 * Montato da prenotaInterna.client.js.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { it } from 'react-day-picker/locale';
import 'react-day-picker/style.css';
import '../../styles/prenotaInterna.css';

const FUSO = 'Europe/Rome';
const giornoRoma = (iso) => new Date(iso).toLocaleDateString('sv-SE', { timeZone: FUSO }); // YYYY-MM-DD in ora di Roma
const giornoLocale = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dataDi = (chiave) => { const [y, m, g] = chiave.split('-').map(Number); return new Date(y, m - 1, g); };
const oraDi = (iso) => new Date(iso).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit', timeZone: FUSO });
const TEL = <a href="tel:+390733232905">0733 232905</a>;
// Su telefono liste e moduli compaiono sotto il calendario: si porta lo schermo lì, rispettando "riduci animazioni".
const vaiA = (ref) => requestAnimationFrame(() => {
  if (!ref.current || !matchMedia('(max-width: 720px)').matches) return;
  ref.current.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
});
const lunga = (iso) => new Date(iso).toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', timeZone: FUSO });

export default function PrenotaInterna({ tipo, sede, slotIniziali, prefill = {}, meta = {}, onPrenotato, ricarica, token = null }) {
  const [slot, setSlot] = useState(slotIniziali);
  const liberi = useMemo(() => new Set(slot.map(giornoRoma)), [slot]);
  const giorniOrdinati = useMemo(() => [...liberi].sort(), [liberi]);
  const [giorno, setGiorno] = useState(() => dataDi(giorniOrdinati[0]));
  const [scelto, setScelto] = useState(null);
  const [dati, setDati] = useState({ nome: prefill.nome || '', cognome: prefill.cognome || '', email: prefill.email || '', cellulare: prefill.telefono || '' });
  const [privacy, setPrivacy] = useState(false);
  const [invio, setInvio] = useState(false);
  const [errore, setErrore] = useState('');
  const [avviso, setAvviso] = useState('');
  const [fatto, setFatto] = useState(null);
  const orariRef = useRef(null);
  const confermaRef = useRef(null);
  const esitoRef = useRef(null);
  useEffect(() => { if (fatto && esitoRef.current) { esitoRef.current.focus({ preventScroll: true }); esitoRef.current.scrollIntoView({ block: 'center' }); } }, [fatto]);

  const chiaveGiorno = giorno ? giornoLocale(giorno) : '';
  const orari = slot.filter((s) => giornoRoma(s) === chiaveGiorno);
  const datiCompleti = !!token || !!(prefill.email && prefill.nome); // spostamento o dati dal form del sito: si conferma con un click
  const telefonica = tipo === 'chiamata';

  if (fatto) {
    return (
      <div className="pi pi-esito" ref={esitoRef} tabIndex={-1} role="status">
        <p className="pi-ok">{token ? 'Appuntamento spostato' : 'Appuntamento confermato'}</p>
        <p className="pi-scelta">{lunga(fatto.inizio)} alle {oraDi(fatto.inizio)}</p>
        <p className="pi-nota">{telefonica ? 'Ti chiameremo a quest’ora.' : 'Ti aspettiamo in sede.'} Ti abbiamo scritto una mail di conferma{dati.email ? <> a <strong>{dati.email}</strong></> : ''}.</p>
        {fatto.token && <p className="pi-link"><a href={`/prenota/gestisci?t=${fatto.token}`}>Sposta o disdici</a> · <a href={`/api/ics?t=${fatto.token}`}>Aggiungi al calendario</a></p>}
      </div>
    );
  }

  const conferma = async (ev) => {
    ev.preventDefault();
    setInvio(true);
    setErrore('');
    const corpo = token ? { t: token, inizio: scelto } : { tipo, sede, inizio: scelto, ...dati, messaggio: prefill.note || '', flusso: meta.flusso || 'prenota', utm: window.lumeGetUtm?.() || {}, vid: window.lumeGetVid?.() || '' };
    try {
      const r = await fetch(token ? '/api/sposta' : '/api/prenota', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) });
      const d = await r.json().catch(() => ({}));
      if (d.ok) {
        setFatto({ inizio: d.inizio, token: d.token });
        try { onPrenotato && onPrenotato({ uid: d.token }); } catch (e) { /* il tracciamento non deve fermare la conferma */ }
        return;
      }
      if (d.errore === 'slot_occupato') {
        // Normale: qualcuno ha preso l'orario mentre si compilava. Si ricaricano gli orari, non si "riprova".
        let nuovi = null;
        try { nuovi = await ricarica(); } catch { /* errore di rete: sotto */ }
        if (nuovi) {
          setScelto(null);
          setSlot(nuovi);
          setAvviso(nuovi.length ? 'Qualcuno ha appena prenotato questo orario. Scegline un altro: i tuoi dati restano compilati.' : 'Non ci sono più orari liberi: chiamaci e fissiamo insieme.');
          if (nuovi.length && !nuovi.some((s) => giornoRoma(s) === chiaveGiorno)) setGiorno(dataDi(giornoRoma(nuovi[0])));
          vaiA(orariRef);
        } else {
          setErrore('Non riusciamo ad aggiornare gli orari. Riprova tra poco: i tuoi dati restano compilati.');
        }
      } else if (d.errore === 'troppe_prenotazioni') {
        setErrore(<>Hai già tre appuntamenti in programma. Per spostarne uno o annullarlo, chiamaci allo {TEL}.</>);
      } else if (r.status >= 500 || r.status === 0) {
        setErrore(<>Non siamo riusciti a confermare la prenotazione. I dati inseriti sono ancora qui: riprova tra poco oppure chiamaci allo {TEL}.</>);
      } else {
        setErrore('Controlla nome, email e telefono: manca un dato o un formato non è corretto.');
      }
    } catch {
      setErrore(<>Non siamo riusciti a confermare la prenotazione. I dati inseriti sono ancora qui: riprova tra poco oppure chiamaci allo {TEL}.</>);
    }
    setInvio(false);
  };

  if (!slot.length) return <div className="pi"><p className="pi-avviso" role="status">{avviso || <>Non ci sono orari liberi: chiamaci allo {TEL} e fissiamo insieme.</>}</p></div>;

  const campo = (nome, etichetta, tipoInput, richiesto, auto) => (
    <label className="pi-campo">
      <span>{etichetta}{richiesto ? '' : ' (facoltativo)'}</span>
      <input name={nome} type={tipoInput} required={richiesto} autoComplete={auto} autoCapitalize={tipoInput === 'email' ? 'none' : undefined} spellCheck={tipoInput === 'email' ? false : undefined} value={dati[nome]} onChange={(e) => setDati({ ...dati, [nome]: e.target.value })} />
    </label>
  );

  return (
    <div className="pi">
      {avviso && <p className="pi-avviso" role="status">{avviso}</p>}
      <div className="pi-colonne">
        <div className="pi-cal">
          <DayPicker
            mode="single"
            locale={it}
            weekStartsOn={1}
            selected={giorno}
            onSelect={(d) => { if (d) { setGiorno(d); setScelto(null); setAvviso(''); vaiA(orariRef); } }}
            disabled={(d) => !liberi.has(giornoLocale(d))}
            startMonth={dataDi(giorniOrdinati[0])}
            endMonth={dataDi(giorniOrdinati[giorniOrdinati.length - 1])}
            defaultMonth={giorno}
          />
        </div>
        <div className="pi-orari-col" ref={orariRef}>
          <p className="pi-titolo" id="pi-titolo-orari">{giorno ? `Orari disponibili · ${lunga(orari[0] || slot[0])}` : 'Scegli un giorno'}</p>
          <div className="pi-lista" role="group" aria-labelledby="pi-titolo-orari">
            {orari.map((s) => (
              <button key={s} type="button" aria-pressed={s === scelto} className="pi-ora" onClick={() => { setScelto(s); setAvviso(''); vaiA(confermaRef); }}>{oraDi(s)}{s === scelto && <span aria-hidden="true"> ✓</span>}</button>
            ))}
          </div>
        </div>
      </div>

      {scelto && (
        <form className="pi-conferma" onSubmit={conferma} ref={confermaRef}>
          <p className="pi-scelta">{lunga(scelto)} alle {oraDi(scelto)}</p>
          {!datiCompleti && (
            <div className="pi-dati">
              {campo('nome', 'Nome', 'text', true, 'given-name')}
              {campo('cognome', 'Cognome', 'text', false, 'family-name')}
              {campo('email', 'Email', 'email', true, 'email')}
              {campo('cellulare', 'Telefono', 'tel', true, 'tel')}
              <label className="pi-privacy">
                <input type="checkbox" required checked={privacy} onChange={(e) => setPrivacy(e.target.checked)} />
                <span>Ho letto l’<a href="/privacy" target="_blank" rel="noopener">informativa privacy</a> e acconsento al trattamento dei dati per gestire la mia prenotazione.</span>
              </label>
            </div>
          )}
          {errore && <p className="pi-errore" role="alert">{errore}</p>}
          <button className="pi-invia" type="submit" disabled={invio}>{invio ? 'Invio della prenotazione…' : token ? 'Conferma il nuovo orario' : 'Conferma appuntamento'}</button>
        </form>
      )}
    </div>
  );
}
