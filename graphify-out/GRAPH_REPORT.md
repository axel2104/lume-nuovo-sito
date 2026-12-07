# Graph Report - lume-nuovo-sito  (2026-12-05)

## Corpus Check
- 208 files · ~2,013,634 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: .css 9, (none) 3, .example 1)

## Summary
- 1163 nodes · 2159 edges · 73 communities (63 shown, 10 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 131 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `42d6b2d0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- abbonamenti.astro
- planning.ts
- pages/index.astro
- blackfriday.astro
- STATO.md — stato del lavoro
- ambiente.mjs
- content.config.ts
- Centro Lume Macerata
- scripts
- Les Mills (brand di programmi fitness)
- initForm
- dependencies
- tracking.js
- Ba
- 2. Obblighi dell'Abbonato
- 4. Scuola Nuoto Bambini
- prenotaInterna.client.js
- link.astro
- tsconfig.json
- el
- inaugurazione-lume-urban.md
- 6. Attività adulti
- planning.test.mjs
- discipline/index.astro
- env.d.ts
- esegui.sh
- GitHub Actions workflow Check
- centri/[slug].astro
- package.json
- 5. Settore agonistico, preagonistico e pallanuoto
- 1. Sottoscrizione del contratto di abbonamento
- 10. Accesso automatizzato al Club
- 11. Trattamento dei dati personali
- regolamento.md
- 12. Modifiche, reclami, legge e foro
- 7. Acqua Nido e Acqua Mamma (3-36 mesi)
- ref_astro_content
- scuola-nuoto.astro
- chat.ts
- PrenotaInterna.jsx
- chat.client.js
- prova.astro
- devDependencies
- pg_planning_sync.py
- Layout.astro
- corriadmo-2026.md
- Footer.astro
- initPannelli
- discipline/[slug].astro
- form-completo.mjs
- giornata-gentilezza-mente-e-corpo.md
- keystatic.config.ts
- totem.astro
- 20261012_sito_lead_eventi_rpc.sql
- TourVirtuale.astro
- pagine.mjs
- BannerCampagna.astro
- Black Week Red Pass — link e UTM per le ads
- contenuti.mjs
- testi.ts
- 9. Reformer
- ref_astro_content
- Footer.astro
- abbonamenti.ts
- create-checkout.js
- ProvaCodice.astro
- SchedePiani.astro
- SelettoreFormula.astro

## God Nodes (most connected - your core abstractions)
1. `Ba()` - 90 edges
2. `initForm()` - 27 edges
3. `astro` - 23 edges
4. `leggiJson()` - 23 edges
5. `rpc()` - 20 edges
6. `lezioniValide()` - 19 edges
7. `pa()` - 17 edges
8. `d()` - 17 edges
9. `STATO.md — stato del lavoro` - 17 edges
10. `scripts` - 16 edges

## Surprising Connections (you probably didn't know these)
- `CLAUDE.md — rimando ad AGENTS.md` --references--> `STATO.md — stato del lavoro`  [EXTRACTED]
  CLAUDE.md → docs/STATO.md
- `inviaBeacon()` --indirect_call--> `vidCorrente()`  [INFERRED]
  src/scripts/tracking.js → src/lib/leadForm.client.js
- `inviaEvento()` --indirect_call--> `vidCorrente()`  [INFERRED]
  src/scripts/tracking.js → src/lib/leadForm.client.js
- `Tabella Supabase richieste` --semantically_similar_to--> `Airtable — base LUME FITNESS, tabella RICHIESTE`  [INFERRED] [semantically similar]
  docs/SUPABASE.md → docs/N8N.md
- `AGENTS.md — istruzioni del repo` --references--> `N8N.md — specifica dei quattro webhook`  [EXTRACTED]
  AGENTS.md → docs/N8N.md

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

## Communities (73 total, 10 thin omitted)

### Community 0 - "abbonamenti.astro"
Cohesion: 0.13
Nodes (16): colonnaDaPiano(), formulaDi(), pianoPiuEconomicoCon(), altriCentri, aperti, boxMacerata, centri, faq (+8 more)

### Community 1 - "planning.ts"
Cohesion: 0.07
Nodes (54): carte, categorie, categorieUsate, dati, html, livelli, Props, usate (+46 more)

### Community 2 - "pages/index.astro"
Cohesion: 0.12
Nodes (10): apriReel, centri, discipline, galleria, minutiDi(), oreCorsi, piani, reel (+2 more)

### Community 3 - "blackfriday.astro"
Cohesion: 0.15
Nodes (8): Props, clubs, fasce, fotoGold, fotoHero, fotoReformer, servizi, Tessera

### Community 4 - "STATO.md — stato del lavoro"
Cohesion: 0.09
Nodes (49): AGENTS.md — istruzioni del repo, Doppia validazione Zod + Keystatic, ARCHITETTURA.md — piano di progetto del 22 luglio, CLAUDE.md — rimando ad AGENTS.md, FORM.md — contratto dei form con n8n e Airtable, Embed Cal.com nella conferma del form, N8N.md — specifica dei quattro webhook, Airtable — base LUME FITNESS, tabella RICHIESTE (+41 more)

### Community 5 - "ambiente.mjs"
Cohesion: 0.16
Nodes (10): apriBrowser(), contatore(), servi(), TIPI, erroriJs, { esito, chiudi }, erroriJs, { esito, chiudi } (+2 more)

### Community 6 - "content.config.ts"
Cohesion: 0.12
Nodes (17): abbonamenti, centri, collections, discipline, eventi, helpdesk, legale, news (+9 more)

### Community 7 - "Centro Lume Macerata"
Cohesion: 0.11
Nodes (30): Abbonamento Lume, App Lume / area personale, Braccialetto NFC, Centro Lume Macerata, Centro Lume Montecassiano, Certificato medico di idoneità, Reformer Pilates, Scuola Nuoto (+22 more)

### Community 8 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, astro, build, build:fast, check, dev, preview, test (+8 more)

### Community 9 - "Les Mills (brand di programmi fitness)"
Cohesion: 0.11
Nodes (25): Joseph Hubertus Pilates, Les Mills (brand di programmi fitness), AcquaGYM, AcquaWALKING, Boxing Hero, Calisthenics, Corpo Libero, CrossFit (+17 more)

### Community 10 - "initForm"
Cohesion: 0.05
Nodes (60): Props, centri, piani, Props, Props, Props, Agenda, AGENDE (+52 more)

### Community 11 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, astro, @astrojs/netlify, @astrojs/react, @astrojs/sitemap, @fontsource/anton, @fontsource/inter, @keystatic/astro (+7 more)

### Community 12 - "tracking.js"
Cohesion: 0.29
Nodes (9): aggiornaConsenso(), attivaTracciamento(), caricaPixel(), catturaUtm(), generaVid(), inviaBeacon(), leggiIubenda(), utmDaUrl() (+1 more)

### Community 13 - "Ba"
Cohesion: 0.06
Nodes (42): Ba(), A(), ab(), B(), Ba(), c(), ca(), d() (+34 more)

### Community 14 - "2. Obblighi dell'Abbonato"
Cohesion: 0.17
Nodes (12): 2.10 Norme di comportamento, 2.11 Infortuni, 2.1 Pagamento del corrispettivo ed effetti dell'inadempimento, 2.2 Effetti del ritardo nei pagamenti, 2.3 Uso e custodia del Badge. Smarrimento, 2.4 Indirizzo e-mail e aggiornamento dei dati, 2.5 Divieto di cessione del contratto e del Badge, 2.6 Attività e prodotti vietati (+4 more)

### Community 15 - "4. Scuola Nuoto Bambini"
Cohesion: 0.17
Nodes (12): 4.10 Inabilità temporanea alla pratica sportiva, 4.11 Adesione mensile (Flex) con rinnovo automatico, 4.1 Certificato medico, 4.2 Tesseramento, 4.3 Riprese fotografiche, 4.4 Il corso, 4.5 Accesso al corso, 4.6 Direzione tecnica (+4 more)

### Community 16 - "prenotaInterna.client.js"
Cohesion: 0.18
Nodes (8): react, react-dom, leggiSlot(), montaPrenotazioneInterna(), TIPO, mostra(), prerender, radice

### Community 17 - "link.astro"
Cohesion: 0.10
Nodes (20): LINK_BOTTONI, LinkBottone, SFONDI, ambienteAdatto(), avviaVideoHero(), initAnteprimeVideo(), avvia(), ferma() (+12 more)

### Community 18 - "tsconfig.json"
Cohesion: 0.33
Nodes (5): astro/tsconfigs/strict, compilerOptions, baseUrl, paths, extends

### Community 19 - "el"
Cohesion: 0.16
Nodes (24): avviaTotem(), apriPortale(), attesa(), chiudiPortale(), home(), vistaAbbonamenti(), vistaCentro(), vistaCorsi() (+16 more)

### Community 20 - "inaugurazione-lume-urban.md"
Cohesion: 0.50
Nodes (3): Dentro Lume Urban, La serata, Vieni a vedere

### Community 21 - "6. Attività adulti"
Cohesion: 0.18
Nodes (11): 6.10 Modalità di disdetta, 6.1 Certificato medico, 6.2 Tesseramento, 6.3 Attività comprese nell'abbonamento, 6.4 Orari di accesso, 6.5 Orari delle attività, 6.6 Prenotazioni, 6.7 Sospensioni libere (+3 more)

### Community 22 - "planning.test.mjs"
Cohesion: 0.05
Nodes (32): avviaInterazioni(), deviceDi(), etichettaClick(), pulisci(), sorgenteDi(), blocco, FORMULE, html (+24 more)

### Community 23 - "discipline/index.astro"
Cohesion: 0.29
Nodes (5): categorie, centri, discipline, griglia, vuoto

### Community 27 - "centri/[slug].astro"
Cohesion: 0.17
Nodes (9): alCentro(), disc, faq, FOTO_SALE, GIORNI, jsonldCentro, maxGiorno, perGiorno (+1 more)

### Community 28 - "package.json"
Cohesion: 0.14
Nodes (15): name, type, version, @astrojs/check, @astrojs/netlify, @astrojs/react, @astrojs/sitemap, @fontsource/anton (+7 more)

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
Nodes (10): 13. Approvazione specifica delle clausole, 3.1 Definizioni, 3.2 Mezzi di pagamento, 3.3 Variazione dei corrispettivi, 3. Pagamento, 8.1 Oggetto, 8.2 Piani di pagamento, 8.3 Validità (+2 more)

### Community 34 - "12. Modifiche, reclami, legge e foro"
Cohesion: 0.33
Nodes (6): 12.1 Modifiche alle Condizioni Generali, 12.2 Reclami, 12.3 Risoluzione stragiudiziale delle controversie, 12.4 Legge applicabile e foro competente, 12.5 Clausola di salvaguardia, 12. Modifiche, reclami, legge e foro

### Community 35 - "7. Acqua Nido e Acqua Mamma (3-36 mesi)"
Cohesion: 0.33
Nodes (6): 7.1 Tesseramento, 7.2 Pacchetti e lezioni, 7.3 Orari delle lezioni, 7.4 Prenotazioni, 7.5 Disdetta della prenotazione, 7. Acqua Nido e Acqua Mamma (3-36 mesi)

### Community 36 - "ref_astro_content"
Cohesion: 0.13
Nodes (14): adesso, oggi, Props, tutti, Props, tutte, categorieEventi, categorieNews (+6 more)

### Community 37 - "scuola-nuoto.astro"
Cohesion: 0.17
Nodes (10): Props, righe(), GruppoOrari, listinoTesto, nonRecuperabili, notaChiusure, orariRecuperi, Quota (+2 more)

### Community 38 - "chat.ts"
Cohesion: 0.05
Nodes (61): astro, classifica(), CONFIDENZA_MIN, incerta(), INIEZIONE_MIN, INTENTI, QUESTIONS, serveModelloForte() (+53 more)

### Community 39 - "PrenotaInterna.jsx"
Cohesion: 0.36
Nodes (7): react-day-picker, dataDi(), giornoLocale(), giornoRoma(), lunga(), oraDi(), PrenotaInterna()

### Community 40 - "chat.client.js"
Cohesion: 0.26
Nodes (11): disegna(), initChat(), leggi(), salva(), sessione(), analizza(), etichettaDi(), ETICHETTE (+3 more)

### Community 41 - "prova.astro"
Cohesion: 0.09
Nodes (10): barra, centri, domande, form, incluso, minutiDi(), mosaico, NOTE_CENTRO (+2 more)

### Community 42 - "devDependencies"
Cohesion: 0.40
Nodes (5): devDependencies, @astrojs/check, @types/react, @types/react-dom, typescript

### Community 43 - "pg_planning_sync.py"
Cohesion: 0.10
Nodes (11): leggi_centri(), main(), proietta(), get(), blocco(), leggi_md(), main(), mappa_discipline() (+3 more)

### Community 44 - "Layout.astro"
Cohesion: 0.12
Nodes (5): canonical, clientConfig, jsonldGlobale, ogImage, Props

### Community 45 - "corriadmo-2026.md"
Cohesion: 0.50
Nodes (3): Come iscriversi, Il giorno dell'evento, Perché partecipare

### Community 46 - "Footer.astro"
Cohesion: 0.15
Nodes (9): burger, links, menu, PREMIO_INVITO, passi, passaggi, form, INTERESSI (+1 more)

### Community 47 - "initPannelli"
Cohesion: 0.43
Nodes (7): CACHE, initPannelli(), apri(), chiudi(), creaPannello(), prefereRidotto(), scarica()

### Community 48 - "discipline/[slug].astro"
Cohesion: 0.22
Nodes (7): interesseDisciplina(), correlate, disponibile, interesse, livelli, sediDisponibili, simili

### Community 49 - "form-completo.mjs"
Cohesion: 0.17
Nodes (3): RFC-2606, { esito, chiudi }, FINTI

### Community 53 - "keystatic.config.ts"
Cohesion: 0.20
Nodes (5): CATEGORIE_DISCIPLINE, GIORNI_SETTIMANA, INTERESSI_AIRTABLE, SU_GITHUB, robots.txt — lumefitness.it

### Community 54 - "totem.astro"
Cohesion: 0.14
Nodes (9): categoriaDiNome(), campo(), conValori(), centri, coloreDisciplina, fotoEditor, fotoRisolte, prerender (+1 more)

### Community 55 - "20261012_sito_lead_eventi_rpc.sql"
Cohesion: 0.31
Nodes (5): crm_site_events_email_idx, crm_site_events_lead_idx, public.crm_site_events, public.site_registra_evento(), public.site_verifica_email()

### Community 56 - "TourVirtuale.astro"
Cohesion: 0.40
Nodes (3): { centro, scene }, modifica, Scena

### Community 57 - "pagine.mjs"
Cohesion: 0.22
Nodes (7): erroriJs, { esito, chiudi }, interni, LARGHEZZE, PAGINE, risposteKo, rotti

### Community 59 - "Black Week Red Pass — link e UTM per le ads"
Cohesion: 0.33
Nodes (5): Altri canali (nomi già pronti), Black Week Red Pass — link e UTM per le ads, Come arrivano nel CRM, Parametri da mettere nelle ads Meta ("Parametri URL"), URL di destinazione (uno per centro)

### Community 60 - "contenuti.mjs"
Cohesion: 0.33
Nodes (3): @keystatic/core, { esito, chiudi }, reader

### Community 61 - "testi.ts"
Cohesion: 0.33
Nodes (3): testiHome, TestiPagina, testiScuolaNuoto

### Community 62 - "9. Reformer"
Cohesion: 0.40
Nodes (5): 9.1 Pacchetti e lezioni, 9.2 Orari delle lezioni, 9.3 Prenotazioni, 9.4 Disdetta della prenotazione, 9. Reformer

### Community 65 - "ref_astro_content"
Cohesion: 0.13
Nodes (11): Props, articoli, campo, categorie, griglia, usate, vuoto, servizi (+3 more)

### Community 66 - "Footer.astro"
Cohesion: 0.16
Nodes (13): anno, centri, social, telefono, Props, consensoGestito, env, siteConfig (+5 more)

### Community 67 - "abbonamenti.ts"
Cohesion: 0.19
Nodes (10): Props, righe, ColonnaConfronto, eUnaCatena(), euro(), Formula, IdFormula, Piano (+2 more)

### Community 68 - "create-checkout.js"
Cohesion: 0.28
Nodes (7): CORS, DEADLINES, handler(), PIANI, prevenditaChiusa(), tokenSedeValido(), stripe

### Community 69 - "ProvaCodice.astro"
Cohesion: 0.29
Nodes (5): centri, dlg, Props, SEDI, PASS

### Community 70 - "SchedePiani.astro"
Cohesion: 0.29
Nodes (5): chip, Listino, PianoSede, Props, alMese()

### Community 71 - "SelettoreFormula.astro"
Cohesion: 0.50
Nodes (3): formule, Props, FORMULE

## Ambiguous Edges - Review These
- `AcquaGYM` → `Nuoto Libero`  [AMBIGUOUS]
  src/content/discipline/nuoto-libero.md · relation: conceptually_related_to

## Knowledge Gaps
- **20 isolated node(s):** `@astrojs/check`, `@types/react`, `@types/react-dom`, `typescript`, `astro/tsconfigs/strict` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 563 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `t()` connect `Ba` to `link.astro`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Ba()` (e.g. with `A()` and `ja()`) actually correct?**
  _`Ba()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@astrojs/check`, `@types/react`, `@types/react-dom` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `abbonamenti.astro` be split into smaller, more focused modules?**
  _Cohesion score 0.13071895424836602 - nodes in this community are weakly interconnected._
- **Why does `astro` connect `chat.ts` to `planning.ts`, `content.config.ts`, `Layout.astro`, `link.astro`, `package.json`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `planning.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07243195785776997 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `AcquaGYM` and `Nuoto Libero`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._