/**
 * POST /api/verifica — { email, ref? } → { stato: "nuovo" | "esiste" | "iscritto" }
 * Risponde solo con la parola: mai nome, cognome o telefono (vedi docs/SUPABASE.md §6).
 * Con `codice: true` e stato "nuovo" aggiunge il codice del pass prova (landing /prova).
 * Se il database non risponde il form tratta l'utente come nuovo, come col vecchio webhook.
 */
import type { APIRoute } from 'astro';
import { leggiJson, rpc } from '../../lib/supabaseRpc';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const d = await leggiJson(request);
  let stato = 'nuovo';
  try {
    const ref = String(d.ref || '').slice(0, 20);
    stato = ref
      ? await rpc<string>('site_verifica_email', { p_email: String(d.email || ''), p_ref: ref })
      : await rpc<string>('site_verifica_email', { p_email: String(d.email || '') });
  } catch {}
  // `codice: 'evento'` = pass a 5 € della serata universitaria (promo PerfectGym a parte).
  const prova = process.env.CODICE_PROVA || 'LUMEGOLD';
  // con un invito valido (ex soci inclusi, vedi site_verifica_email) il codice è quello del pass a 5 €
  const valore = d.codice === 'evento' ? process.env.CODICE_EVENTO || prova : d.ref ? process.env.CODICE_REF || 'LUMEREF' : prova;
  const codice = d.codice && stato === 'nuovo' ? valore : undefined;
  return Response.json({ stato, codice }, { headers: { 'Cache-Control': 'no-store' } });
};
