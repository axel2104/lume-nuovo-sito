# Graph Report - lume-nuovo-sito  (2026-09-04)

## Corpus Check
- 141 files · ~495,302 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 609 nodes · 878 edges · 86 communities (78 shown, 8 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `14f4677f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Layout.astro
- initForm
- planning.ts
- scripts
- dependencies
- anteprimaVideo.client.js
- pages/index.astro
- initPannelli
- tassonomie.ts
- tracking.js
- tsconfig.json
- form-completo.mjs
- env.d.ts
- LUMe Fitness Club — Architettura del nuovo sito
- README.md
- come-scegliere-abbonamento.md
- disdire-prenotazione-corso.md
- scaricare-fattura.md
- sospendere-abbonamento.md
- nuova-sala-reformer-montecassiano.md
- forms.ts
- Specifica dei webhook n8n
- Planning corsi — contratto con n8n e PerfectGym
- Cosa manca per andare online
- planning.test.mjs
- Supabase — anagrafica, richieste e tutto ciò che verrà
- prenota.astro
- referral.test.mjs
- genera_mappa_centri.py
- abbonamenti.test.mjs
- allenarsi-senza-personale.md
- videoCentro.client.js
- nuoto-libero.md
- esegui.sh

## God Nodes (most connected - your core abstractions)
1. `initForm()` - 19 edges
2. `scripts` - 16 edges
3. `LUMe Fitness Club — Architettura del nuovo sito` - 14 edges
4. `lezioniValide()` - 13 edges
5. `invia()` - 12 edges
6. `renderPlanning()` - 12 edges
7. `Specifica dei webhook n8n` - 12 edges
8. `verifica()` - 9 edges
9. `Cosa manca per andare online` - 9 edges
10. `slotDi()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `monta()` --indirect_call--> `attesa()`  [INFERRED]
  src/pages/prenota.astro → verifica/pagine.mjs
- `etichetta()` --calls--> `dataEstesa()`  [EXTRACTED]
  src/components/editoriale/SezioneNews.astro → src/lib/richtext.ts
- `getStaticPaths()` --calls--> `lezioniValide()`  [EXTRACTED]
  src/pages/planning/[centro].pdf.ts → src/config/planning.ts
- `risparmioAnnuale()` --calls--> `formulaDi()`  [EXTRACTED]
  src/pages/abbonamenti.astro → src/data/abbonamenti.ts
- `prezzoVetrina()` --calls--> `formulaDi()`  [EXTRACTED]
  src/pages/index.astro → src/data/abbonamenti.ts

## Import Cycles
- None detected.

## Communities (86 total, 8 thin omitted)

### Community 0 - "Layout.astro"
Cohesion: 0.09
Nodes (15): SEDI, consensoGestito, env, siteConfig, canonical, clientConfig, ogImage, centri (+7 more)

### Community 1 - "initForm"
Cohesion: 0.16
Nodes (25): corpo(), adessoIso(), cfg(), initForm(), apriPrenotazione(), attribuzione(), caricamento(), errore() (+17 more)

### Community 2 - "planning.ts"
Cohesion: 0.14
Nodes (32): corsiDi(), firma(), GIORNI, giorniDi(), Lezione, lezioniValide(), minuti(), orario() (+24 more)

### Community 3 - "scripts"
Cohesion: 0.07
Nodes (28): @astrojs/check, devDependencies, @astrojs/check, @types/react, @types/react-dom, typescript, name, scripts (+20 more)

### Community 4 - "dependencies"
Cohesion: 0.10
Nodes (21): @astrojs/netlify, @astrojs/react, @fontsource/anton, @fontsource/inter, @keystatic/astro, @keystatic/core, dependencies, astro (+13 more)

### Community 5 - "anteprimaVideo.client.js"
Cohesion: 0.43
Nodes (6): ambienteAdatto(), avviaVideoHero(), initAnteprimeVideo(), avvia(), ferma(), UN_SOLO_VIDEO

### Community 6 - "pages/index.astro"
Cohesion: 0.08
Nodes (32): eUnaCatena(), euro(), Formula, formulaDi(), FORMULE, IdFormula, include(), PASS (+24 more)

### Community 7 - "initPannelli"
Cohesion: 0.43
Nodes (7): CACHE, initPannelli(), apri(), chiudi(), creaPannello(), prefereRidotto(), scarica()

### Community 8 - "tassonomie.ts"
Cohesion: 0.09
Nodes (25): articoli, campo, categorie, usate, vuoto, etichetta(), abbonamenti, centri (+17 more)

### Community 9 - "tracking.js"
Cohesion: 0.31
Nodes (9): vidCorrente(), aggiornaConsenso(), attivaTracciamento(), catturaUtm(), generaVid(), inviaBeacon(), leggiIubenda(), utmDaUrl() (+1 more)

### Community 10 - "tsconfig.json"
Cohesion: 0.33
Nodes (5): astro/tsconfigs/strict, compilerOptions, baseUrl, paths, extends

### Community 11 - "form-completo.mjs"
Cohesion: 0.05
Nodes (27): RFC-2606, CATEGORIE_DISCIPLINE, GIORNI_SETTIMANA, INTERESSI_AIRTABLE, SU_GITHUB, apriBrowser(), contatore(), servi() (+19 more)

### Community 15 - "LUMe Fitness Club — Architettura del nuovo sito"
Cohesion: 0.10
Nodes (21): 10. Roadmap di costruzione (quando si parte), 11. Riuso vs. rifacimento, 12. Media, video e performance, 13. Decisioni aperte, 1. Obiettivo, 2.1 Sito attuale — backup WordPress, 2.2 Progetto Astro già avviato, 2.3 Landing prevendita attiva (+13 more)

### Community 16 - "README.md"
Cohesion: 0.05
Nodes (35): Attenzione a `astro check`, Comandi, Come si verifica, e perché in questo ordine, Convenzioni, Dove sta cosa, I due schemi: l'errore più facile da fare qui dentro, Lume Fitness Club — istruzioni per chi lavora su questo repo, Se lavori attraverso il ponte verso il computer del cliente (+27 more)

### Community 17 - "come-scegliere-abbonamento.md"
Cohesion: 0.50
Nodes (3): Quante volte a settimana ci vieni davvero, Ti alleni in più di un centro, Ti servono i corsi o la sala

### Community 62 - "forms.ts"
Cohesion: 0.09
Nodes (21): Agenda, AGENDE, campiAnagrafica, Campo, confermaAssistenza, FLUSSI, Flusso, Interesse (+13 more)

### Community 67 - "Specifica dei webhook n8n"
Cohesion: 0.09
Nodes (23): 0. Le quattro cose da sapere prima di aprire n8n, 10. Checklist, 1. `PUBLIC_WEBHOOK_CHECK` — verifica dell'email, 2. `PUBLIC_WEBHOOK_LEAD` — il lead, 3. `PUBLIC_WEBHOOK_VISIT` — beacon di pageview, 4. Il webhook di Cal.com — `BOOKING_CREATED`, 5. `source` e `medium` — come sono decisi, 6. `PUBLIC_WEBHOOK_PLANNING` — non urgente (+15 more)

### Community 68 - "Planning corsi — contratto con n8n e PerfectGym"
Cohesion: 0.14
Nodes (13): 1. Come arrivano i dati, 2. Il webhook, 3. Da dove prendere i corsi in PerfectGym, 4. Configurazione, 5. Note sul layout, 6. Checklist, Aggiornare anche lo snapshot, Dalla risposta di PerfectGym al contratto (+5 more)

### Community 69 - "Cosa manca per andare online"
Cohesion: 0.14
Nodes (14): 1. Gli id PerfectGym dei piani, 2. Orari piscina — in vigore dal 7 settembre, 3. Scuola nuoto — stagione e listino, 4. Cal.com — gli event type, 5. Webhook n8n — da costruire, 6. Piediripa e Urban — dati da confermare, 7. Discipline — difficoltà, intensità, durata, 8. Foto delle attività — il cliente le sta preparando (+6 more)

### Community 70 - "planning.test.mjs"
Cohesion: 0.14
Nodes (10): PLANNING_ESEMPIO, a1, casella, conBuco, corsi, min, parallele, s3 (+2 more)

### Community 71 - "Supabase — anagrafica, richieste e tutto ciò che verrà"
Cohesion: 0.15
Nodes (12): 1. Dove sta ogni cosa, 2. Come si applica, 3. Cosa c'è adesso — fase 1, 4. Cosa deve fare il workflow n8n, 5. Le fasi successive, 6. Una cosa da non copiare, `richieste`, RLS: attiva, e zero policy (+4 more)

### Community 72 - "prenota.astro"
Cohesion: 0.17
Nodes (17): attendiIframe(), coda(), montaPrenotazione(), origine(), origineEmbed(), smontaPrenotazione(), AGENDE, aggiorna() (+9 more)

### Community 73 - "referral.test.mjs"
Cohesion: 0.25
Nodes (6): invita, PASS, PREMIO, prezzi, prova, tracking

### Community 74 - "genera_mappa_centri.py"
Cohesion: 0.60
Nodes (4): leggi_centri(), main(), proietta(), Mercator in pixel globali allo zoom scelto.

### Community 75 - "abbonamenti.test.mjs"
Cohesion: 0.40
Nodes (3): FORMULE, html, piani

### Community 76 - "allenarsi-senza-personale.md"
Cohesion: 0.50
Nodes (3): Chi può farlo, Le tre regole, Quando

## Knowledge Gaps
- **248 isolated node(s):** `GIORNI_SETTIMANA`, `INTERESSI_AIRTABLE`, `CATEGORIE_DISCIPLINE`, `SU_GITHUB`, `name` (+243 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `passo()` connect `form-completo.mjs` to `pages/index.astro`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Why does `initForm()` connect `initForm` to `forms.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Why does `corpo()` connect `initForm` to `form-completo.mjs`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **What connects `GIORNI_SETTIMANA`, `INTERESSI_AIRTABLE`, `CATEGORIE_DISCIPLINE` to the rest of the system?**
  _248 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Layout.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.09308510638297872 - nodes in this community are weakly interconnected._
- **Should `planning.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1358974358974359 - nodes in this community are weakly interconnected._
- **Should `scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._