/** POST /api/wrapped-visto — conta la visita al Wrapped (la pagina è in cache, quindi il conteggio sta qui). */
import type { APIRoute } from 'astro';
import { rpc } from '../../lib/supabaseRpc';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const codice = (await request.text()).trim();
  if (!/^[0-9a-f]{16}$/.test(codice)) return new Response(null, { status: 400 });
  try { await rpc('site_wrapped_visto', { p_codice: codice }); } catch { /* il conteggio non deve mai rompere la pagina */ }
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
};
