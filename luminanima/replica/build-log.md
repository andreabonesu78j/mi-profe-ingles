# Build log: Madame Luna

| screen | date | status | missing | harder than expected |
| --- | --- | --- | --- | --- |
| shell | 2026-12-04 | done | PWA manifest + service worker (should-have) | `unlock` is a reserved word in MariaDB: column renamed to `unlock_type` in schema.sql |
| S02 Hoy | 2026-12-04 | done | spreads list (comes with S05) | — |
| S03 Carta del día | 2026-12-04 | partial | short Haiku text (needs the API key) | guests draw in the browser and keep it on the device; signed-in users draw on the server (one per day, streak) |
| S13 Cartas | 2026-12-04 | done | — | — |
| S14 Ficha | 2026-12-04 | done | — | each card URL gets its own title, description and og:image from PHP, so search engines index all 78 |
| S15 Cuenta | 2026-12-04 | partial | delete account, reminders, plan (M6/M7) | — |
| S04–S12, S16, S17 | — | stub | "Muy pronto" pages for Preguntar and Diario | — |

Notes
- The app page is standalone (no theme header/footer) and uses `template_include`, so LightStart maintenance mode still blocks it while the site is closed.
- Front end is Preact + esbuild in `luna-plugin/app` (plain JSX for now, not TypeScript); build with `npm run build`.
| Landing /espiritualidad/ | 2026-12-04 | done | — | SEO keywords from a research pass (tarot gratis, carta del día, significado de las cartas); FAQPage + WebPage JSON-LD; app home moved to /espiritualidad/hoy/; library accepts ?grupo=cups |
| S04 Ask (question, pick 3, reveal) | 2026-12-04 | done | rewarded ads not built yet: 1 free reading/day per account | tested end to end with a local fake API, 390 + 1440 |
| S05 Reading (AI, wait, retry, refused) | 2026-12-04 | done | Sonnet paid readings wait for credits | the 60-90 s generation needed a claim + poll design |
| S06 Journal | 2026-12-04 | done | no notes or delete-one yet | |
| S00 Hub "Espiritualidad práctica" | 2026-12-04 | done | Horóscopo, Astrología, Desarrollo personal, Rituales marked "Próximamente" | built as a normal WordPress page (/espiritualidad-practica/, page 12) so it uses the site theme; Madame Luna stays at /espiritualidad/ |
