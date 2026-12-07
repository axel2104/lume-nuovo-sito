# Graph Report - lume-nuovo-sito  (2026-10-05)

## Corpus Check
- 149 files · ~850,146 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 653 nodes · 1126 edges · 41 communities (35 shown, 6 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 45 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3b83378e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- abbonamenti.ts
- planning.ts
- pages/index.astro
- initPannelli
- STATO.md — stato del lavoro
- form-completo.mjs
- Layout.astro
- Centro Lume Macerata
- scripts
- Les Mills (brand di programmi fitness)
- forms.ts
- dependencies
- planning.test.mjs
- tracking.js
- 2. Obblighi dell'Abbonato
- 4. Scuola Nuoto Bambini
- referral.test.mjs
- anteprimaVideo.client.js
- tsconfig.json
- genera_mappa_centri.py
- abbonamenti.test.mjs
- 6. Attività adulti
- hero-home.test.mjs
- pixel.test.mjs
- env.d.ts
- esegui.sh
- GitHub Actions workflow Check
- 5. Settore agonistico, preagonistico e pallanuoto
- 1. Sottoscrizione del contratto di abbonamento
- 10. Accesso automatizzato al Club
- 11. Trattamento dei dati personali
- regolamento.md
- 12. Modifiche, reclami, legge e foro
- 7. Acqua Nido e Acqua Mamma (3-36 mesi)
- 8. Pacchetti di lezioni individuali
- prenota.astro
- videoCentro.client.js

## God Nodes (most connected - your core abstractions)
1. `lezioniValide()` - 19 edges
2. `initForm()` - 19 edges
3. `STATO.md — stato del lavoro` - 17 edges
4. `scripts` - 16 edges
5. `N8N.md — specifica dei quattro webhook` - 14 edges
6. `invia()` - 12 edges
7. `renderPlanning()` - 12 edges
8. `2. Obblighi dell'Abbonato` - 12 edges
9. `4. Scuola Nuoto Bambini` - 12 edges
10. `AGENTS.md — istruzioni del repo` - 12 edges

## Surprising Connections (you probably didn't know these)
- `monta()` --indirect_call--> `attesa()`  [INFERRED]
  src/pages/prenota.astro → verifica/pagine.mjs
- `SUPABASE.md — anagrafica e richieste, fase 1` --references--> `Migrazione Supabase 20260827_anagrafica_e_richieste`  [EXTRACTED]
  docs/SUPABASE.md → supabase/migrations/20260827_anagrafica_e_richieste.sql
- `Migrazione Supabase 20260827_anagrafica_e_richieste` --implements--> `Tabella Supabase richieste`  [EXTRACTED]
  supabase/migrations/20260827_anagrafica_e_richieste.sql → docs/SUPABASE.md
- `Migrazione Supabase 20260827_anagrafica_e_richieste` --implements--> `trova_o_crea_utente() e trigger aggancia_utente()`  [EXTRACTED]
  supabase/migrations/20260827_anagrafica_e_richieste.sql → docs/SUPABASE.md
- `Migrazione Supabase 20260827_anagrafica_e_richieste` --implements--> `Tabella Supabase utenti`  [EXTRACTED]
  supabase/migrations/20260827_anagrafica_e_richieste.sql → docs/SUPABASE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **I quattro centri Lume Fitness Club** — src_content_centri_macerata, src_content_centri_montecassiano, src_content_centri_piediripa, src_content_centri_urban [EXTRACTED 1.00]
- **Gestione abbonamento e area personale** — src_content_helpdesk_sospendere_abbonamento, src_content_helpdesk_scaricare_fattura, src_content_news_come_scegliere_abbonamento, app_lume, abbonamento_lume [INFERRED 0.75]
- **Accesso al club tramite braccialetto NFC** — src_content_helpdesk_accesso_senza_braccialetto, src_content_helpdesk_allenarsi_senza_personale, src_content_helpdesk_certificato_medico_scuola_nuoto, braccialetto_nfc [INFERRED 0.85]
- **Offerta Reformer di Montecassiano** — src_content_news_nuova_sala_reformer_montecassiano, src_content_eventi_masterclass_reformer_ottobre, reformer_pilates, centro_montecassiano [INFERRED 0.85]
- **Pipeline dei lead: sito → n8n → Supabase/Airtable → Cal.com** — docs_form, docs_n8n, docs_supabase [INFERRED 0.85]
- **Discipline di acqua fitness al centro Montecassiano** — src_content_discipline_acquagym, src_content_discipline_acquawalking, src_content_discipline_lesmills_aqua, src_content_discipline_nuoto_libero [INFERRED 0.95]
- **Discipline con variante Les Mills VIRTUAL (versione video in sala)** — src_content_discipline_lesmills_bodyattack, src_content_discipline_lesmills_bodybalance, src_content_discipline_lesmills_bodycombat, src_content_discipline_lesmills_bodypump, src_content_discipline_lesmills_core, src_content_discipline_lesmills_rpm [INFERRED 0.95]
- **Programmi esclusivi Lume nati in collaborazione con Technogym** — src_content_discipline_boxing_hero, src_content_discipline_intensityou, src_content_discipline_gym_floor, technogym [INFERRED 0.95]
- **I tre piani di abbonamento Lume (contenimento: Sala Pesi ⊂ All Lume ⊂ GOLD)** — src_content_abbonamenti_sala_pesi, src_content_abbonamenti_all_lume, src_content_abbonamenti_gold [INFERRED 0.95]

## Communities (41 total, 6 thin omitted)

### Community 0 - "abbonamenti.ts"
Cohesion: 0.09
Nodes (25): alCentro(), ColonnaConfronto, colonnaDaPiano(), eUnaCatena(), euro(), Formula, formulaDi(), FORMULE (+17 more)

### Community 1 - "planning.ts"
Cohesion: 0.09
Nodes (45): corsiDi(), firma(), GIORNI, giorniDi(), Lezione, lezioniValide(), minuti(), orario() (+37 more)

### Community 2 - "pages/index.astro"
Cohesion: 0.10
Nodes (23): testiHome, TestiPagina, testiScuolaNuoto, campo(), conValori(), righe(), apriReel, aTempo() (+15 more)

### Community 3 - "initPannelli"
Cohesion: 0.43
Nodes (7): CACHE, initPannelli(), apri(), chiudi(), creaPannello(), prefereRidotto(), scarica()

### Community 4 - "STATO.md — stato del lavoro"
Cohesion: 0.10
Nodes (42): AGENTS.md — istruzioni del repo, Doppia validazione Zod + Keystatic, Ogni ripiego deve essere una via d'uscita, ARCHITETTURA.md — piano di progetto del 22 luglio, CLAUDE.md — rimando ad AGENTS.md, FORM.md — contratto dei form con n8n e Airtable, Embed Cal.com nella conferma del form, N8N.md — specifica dei quattro webhook (+34 more)

### Community 5 - "form-completo.mjs"
Cohesion: 0.07
Nodes (22): RFC-2606, apriBrowser(), contatore(), servi(), TIPI, { esito, chiudi }, reader, { esito, chiudi } (+14 more)

### Community 6 - "Layout.astro"
Cohesion: 0.05
Nodes (39): articoli, campo, categorie, usate, vuoto, etichetta(), SEDI, consensoGestito (+31 more)

### Community 7 - "Centro Lume Macerata"
Cohesion: 0.11
Nodes (30): Abbonamento Lume, App Lume / area personale, Braccialetto NFC, Centro Lume Macerata, Centro Lume Montecassiano, Certificato medico di idoneità, Reformer Pilates, Scuola Nuoto (+22 more)

### Community 8 - "scripts"
Cohesion: 0.07
Nodes (28): @astrojs/check, devDependencies, @astrojs/check, @types/react, @types/react-dom, typescript, name, scripts (+20 more)

### Community 9 - "Les Mills (brand di programmi fitness)"
Cohesion: 0.11
Nodes (26): Joseph Hubertus Pilates, Les Mills (brand di programmi fitness), Metodo Pilates, AcquaGYM, AcquaWALKING, Boxing Hero, Calisthenics, Corpo Libero (+18 more)

### Community 10 - "forms.ts"
Cohesion: 0.06
Nodes (46): corpo(), Agenda, AGENDE, campiAnagrafica, Campo, confermaAssistenza, FLUSSI, Flusso (+38 more)

### Community 11 - "dependencies"
Cohesion: 0.09
Nodes (23): @astrojs/netlify, @astrojs/react, @astrojs/sitemap, @fontsource/anton, @fontsource/inter, @keystatic/astro, @keystatic/core, dependencies (+15 more)

### Community 12 - "planning.test.mjs"
Cohesion: 0.18
Nodes (9): a1, casella, conBuco, corsi, min, parallele, s3, slot (+1 more)

### Community 13 - "tracking.js"
Cohesion: 0.26
Nodes (10): vidCorrente(), aggiornaConsenso(), attivaTracciamento(), caricaPixel(), catturaUtm(), generaVid(), inviaBeacon(), leggiIubenda() (+2 more)

### Community 14 - "2. Obblighi dell'Abbonato"
Cohesion: 0.17
Nodes (12): 2.10 Norme di comportamento, 2.11 Infortuni, 2.1 Pagamento del corrispettivo ed effetti dell'inadempimento, 2.2 Effetti del ritardo nei pagamenti, 2.3 Uso e custodia del Badge. Smarrimento, 2.4 Indirizzo e-mail e aggiornamento dei dati, 2.5 Divieto di cessione del contratto e del Badge, 2.6 Attività e prodotti vietati (+4 more)

### Community 15 - "4. Scuola Nuoto Bambini"
Cohesion: 0.17
Nodes (12): 4.10 Inabilità temporanea alla pratica sportiva, 4.11 Adesione mensile (Flex) con rinnovo automatico, 4.1 Certificato medico, 4.2 Tesseramento, 4.3 Riprese fotografiche, 4.4 Il corso, 4.5 Accesso al corso, 4.6 Direzione tecnica (+4 more)

### Community 16 - "referral.test.mjs"
Cohesion: 0.25
Nodes (6): invita, PASS, PREMIO, prezzi, prova, tracking

### Community 17 - "anteprimaVideo.client.js"
Cohesion: 0.43
Nodes (6): ambienteAdatto(), avviaVideoHero(), initAnteprimeVideo(), avvia(), ferma(), UN_SOLO_VIDEO

### Community 18 - "tsconfig.json"
Cohesion: 0.33
Nodes (5): astro/tsconfigs/strict, compilerOptions, baseUrl, paths, extends

### Community 19 - "genera_mappa_centri.py"
Cohesion: 0.60
Nodes (4): leggi_centri(), main(), proietta(), Mercator in pixel globali allo zoom scelto.

### Community 20 - "abbonamenti.test.mjs"
Cohesion: 0.22
Nodes (7): blocco, FORMULE, html, inCima, macerata, montecassiano, piani

### Community 21 - "6. Attività adulti"
Cohesion: 0.18
Nodes (11): 6.10 Modalità di disdetta, 6.1 Certificato medico, 6.2 Tesseramento, 6.3 Attività comprese nell'abbonamento, 6.4 Orari di accesso, 6.5 Orari delle attività, 6.6 Prenotazioni, 6.7 Sospensioni libere (+3 more)

### Community 29 - "5. Settore agonistico, preagonistico e pallanuoto"
Cohesion: 0.20
Nodes (10): 5.1 Durata del corso, 5.2 Certificato medico, 5.3 Assicurazione e tesseramento, 5.4 Gare, 5.5 Materiale tecnico, 5.6 Frequenza, 5.7 Inabilità temporanea alla pratica sportiva, 5.8 Adesione mensile con rinnovo automatico (+2 more)

### Community 30 - "1. Sottoscrizione del contratto di abbonamento"
Cohesion: 0.22
Nodes (9): 1.1 Validità e decorrenza delle Condizioni Generali, 1.2 Club a cui si applicano, 1.3 Tesseramento e assicurazione, 1.4 Conclusione del Contratto di Abbonamento, 1.5 Diritto di recesso del consumatore (ripensamento), 1.6 Badge di accesso, 1.7 Minori di età, 1.8 Chiusure eventuali (+1 more)

### Community 31 - "10. Accesso automatizzato al Club"
Cohesion: 0.29
Nodes (7): 10.1 Fasce orarie di accesso automatizzato, 10.2 Requisiti di accesso, 10.3 Sicurezza e norme di condotta, 10.4 Responsabilità dell'utente, 10.5 Conseguenze delle violazioni, 10.6 Dichiarazione di consapevolezza, 10. Accesso automatizzato al Club

### Community 32 - "11. Trattamento dei dati personali"
Cohesion: 0.29
Nodes (7): 11.1 Titolare del trattamento, 11.2 Informativa, 11.3 Dati relativi alla salute, 11.4 Videosorveglianza, 11.5 Immagini e riprese fotografiche, 11.6 Diritti dell'interessato, 11. Trattamento dei dati personali

### Community 33 - "regolamento.md"
Cohesion: 0.18
Nodes (10): 13. Approvazione specifica delle clausole, 3.1 Definizioni, 3.2 Mezzi di pagamento, 3.3 Variazione dei corrispettivi, 3. Pagamento, 9.1 Pacchetti e lezioni, 9.2 Orari delle lezioni, 9.3 Prenotazioni (+2 more)

### Community 34 - "12. Modifiche, reclami, legge e foro"
Cohesion: 0.33
Nodes (6): 12.1 Modifiche alle Condizioni Generali, 12.2 Reclami, 12.3 Risoluzione stragiudiziale delle controversie, 12.4 Legge applicabile e foro competente, 12.5 Clausola di salvaguardia, 12. Modifiche, reclami, legge e foro

### Community 35 - "7. Acqua Nido e Acqua Mamma (3-36 mesi)"
Cohesion: 0.33
Nodes (6): 7.1 Tesseramento, 7.2 Pacchetti e lezioni, 7.3 Orari delle lezioni, 7.4 Prenotazioni, 7.5 Disdetta della prenotazione, 7. Acqua Nido e Acqua Mamma (3-36 mesi)

### Community 36 - "8. Pacchetti di lezioni individuali"
Cohesion: 0.40
Nodes (5): 8.1 Oggetto, 8.2 Piani di pagamento, 8.3 Validità, 8.4 Prenotazioni, 8. Pacchetti di lezioni individuali

### Community 37 - "prenota.astro"
Cohesion: 0.17
Nodes (17): attendiIframe(), coda(), montaPrenotazione(), origine(), origineEmbed(), smontaPrenotazione(), AGENDE, aggiorna() (+9 more)

## Ambiguous Edges - Review These
- `AcquaGYM` → `Nuoto Libero`  [AMBIGUOUS]
  src/content/discipline/nuoto-libero.md · relation: conceptually_related_to

## Knowledge Gaps
- **259 isolated node(s):** `GIORNI_SETTIMANA`, `INTERESSI_AIRTABLE`, `CATEGORIE_DISCIPLINE`, `SU_GITHUB`, `name` (+254 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `AcquaGYM` and `Nuoto Libero`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `AGENTS.md — istruzioni del repo` connect `STATO.md — stato del lavoro` to `planning.ts`, `forms.ts`, `Layout.astro`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Why does `STATO.md — stato del lavoro` connect `STATO.md — stato del lavoro` to `planning.ts`, `forms.ts`, `genera_mappa_centri.py`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Why does `passo()` connect `pages/index.astro` to `form-completo.mjs`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **What connects `GIORNI_SETTIMANA`, `INTERESSI_AIRTABLE`, `CATEGORIE_DISCIPLINE` to the rest of the system?**
  _259 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `abbonamenti.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08912655971479501 - nodes in this community are weakly interconnected._
- **Should `planning.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09117475160724722 - nodes in this community are weakly interconnected._