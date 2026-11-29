# Persiana Medisol — Astro + JavaScript

Restyling moderno e responsive della landing page [persiana.medisol.it](https://persiana.medisol.it), realizzato con Astro 7 e JavaScript.

Questa è la versione JavaScript del progetto: non usa annotazioni TypeScript, `tsconfig.json` o dipendenze di sviluppo TypeScript. I moduli in `src/scripts/` usano JSDoc e `jsconfig.json` per avere controlli e suggerimenti nell’editor senza cambiare linguaggio.

## Avvio

```bash
npm install
npm run dev
```

Il server di sviluppo è disponibile all’indirizzo indicato da Astro (normalmente `http://localhost:4321`).

## Comandi

```bash
npm run dev      # avvio del server di sviluppo
npm run build    # build statica ottimizzata in dist/
npm run preview  # anteprima locale della build
```

## Caratteristiche

- Layout responsive per smartphone, tablet e desktop.
- Palette coordinata con il blu e il giallo del logo Medisol.
- Immagini originali ottimizzate automaticamente in WebP con `srcset` responsive.
- Font Manrope variabile, installato e servito localmente.
- Schede tecniche interattive e navigabili da tastiera.
- Carosello delle recensioni con scroll-snap e controlli accessibili.
- Mappa Google My Maps dei produttori autorizzati, incorporata senza API key.
- Informativa privacy GDPR collegata al modulo di contatto e al footer.
- Toggle chiaro/scuro con preferenza salvata e adattamento automatico al sistema.
- Menu mobile, animazioni leggere e supporto a `prefers-reduced-motion`.
- SEO di base, canonical, Open Graph e dati strutturati Organization.
- Nessun framework JavaScript lato client: le interazioni usano JavaScript nativo.

## Modulo di contatto

Il modulo non richiede un backend: dopo la validazione prepara un’email indirizzata a `info@medisol.it` nel programma di posta dell’utente. Per un invio diretto dal sito sarà necessario collegare un servizio form o un endpoint dedicato in `src/components/ContactForm.astro`.

## Struttura

```text
src/
├── assets/          # Logo e fotografie originali
├── components/      # Header, schede tecniche, recensioni, mappa, form e footer
├── layouts/         # Layout HTML e metadati
├── pages/           # Landing page
├── scripts/         # Moduli JavaScript per le interazioni
└── styles/          # Token e stili globali
```

## Pubblicazione

Caricare il contenuto di `dist/` su un hosting statico oppure collegare il repository a un provider compatibile con Astro. Il dominio configurato in `astro.config.mjs` è `https://persiana.medisol.it`.
