/**
 * POST /api/invita — registra l'invito di un socio tramite la RPC Supabase.
 * Il limite di 5 inviti in 24 ore resta nella RPC: così vale anche fra diverse
 * istanze serverless e per richieste che non passano da questa pagina.
 */
import type { APIRoute } from 'astro';
import { leggiJson, rpc } from '../../lib/supabaseRpc';

export const prerender = false;

const SEDI = new Set(['MACERATA', 'MONTECASSIANO', 'URBAN', 'PIEDIRIPA', 'VALDICHIENTI']);
const STATI = new Set(['non_socio', 'gia_cliente', 'limite', 'consenso']);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const risposta = (ok: boolean, stato: string, status = 200) =>
  Response.json({ ok, stato }, { status, headers: { 'Cache-Control': 'no-store' } });

const testo = (valore: unknown) => (typeof valore === 'string' ? valore.trim() : '');

export const POST: APIRoute = async ({ request }) => {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return risposta(false, 'errore', 403);

  const d = await leggiJson(request);
  if (!d || typeof d !== 'object' || Array.isArray(d)) return risposta(false, 'errore', 400);

  if (testo(d.azienda)) return risposta(true, 'ok');
  if (d.consenso !== true) return risposta(false, 'consenso');

  const email = testo(d.email).toLowerCase();
  const sede = testo(d.sede).toUpperCase();
  const nome = testo(d.nome);
  const cognome = testo(d.cognome);
  const amicoEmail = testo(d.amico_email).toLowerCase();
  const amicoPhone = testo(d.amico_phone);

  if (
    !EMAIL.test(email) ||
    email.length > 254 ||
    !SEDI.has(sede) ||
    !nome ||
    nome.length > 100 ||
    cognome.length > 100 ||
    !EMAIL.test(amicoEmail) ||
    amicoEmail.length > 254 ||
    !amicoPhone ||
    amicoPhone.length > 30
  ) {
    return risposta(false, 'errore', 400);
  }

  try {
    const esito = await rpc<{ ok?: boolean; stato?: string }>('site_referral_invita', {
      p: {
        email,
        sede,
        nome,
        cognome,
        amico_email: amicoEmail,
        amico_phone: amicoPhone,
        consenso: true,
      },
    });

    if (esito.ok === true && esito.stato === 'ok') return risposta(true, 'ok');
    if (esito.ok === false && STATI.has(esito.stato || '')) {
      return risposta(false, esito.stato || 'errore');
    }
    return risposta(false, 'errore', 502);
  } catch {
    return risposta(false, 'errore', 502);
  }
};
