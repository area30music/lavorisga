# lavorisga
gestione aziendale SGA

## Librerie in `lib/`
Il sito non carica niente da servizi esterni per aprirsi. Versioni: Tailwind 3.4.19, Lucide 1.96.0, PDF.js 3.11.174, Firebase 10.8.0.

`lib/tailwind.css` contiene solo le classi usate in `index.html` e `app.js`. Se si aggiungono classi nuove va rigenerato:

    echo '@tailwind base;@tailwind components;@tailwind utilities;' | npx tailwindcss@3.4.19 -c tailwind.config.js -i - -o lib/tailwind.css --minify

e va aumentato il numero `?v=` in `index.html`.
