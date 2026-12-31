# Maua homepage

React (Vite) version of the Maua website: 12 pages in English, Indonesian and Dutch.

    npm install
    npm run dev       # development
    npm run build     # finished site in dist/
    npm run preview   # view dist/

- `index.html`: the only HTML file, a template; `src/routes.js` lists every address of the site
- `src/pages`, `src/components`: the sections as React components
- `src/pages/article`: the one page for all news stories; texts in `src/locales/*/article.jsx`, addresses in `src/routes.js`
- `src/locales/{en,id,nl}`: all text, with the title and description of each page under `meta`
- `src/effects`: animations and interaction, started from the components
- `src/styles.css`: all styles; parts for certain pages are nested in `:where([data-page='...'])`
- `vite.config.js`: renders every page and language to HTML (such as `news-id.html`), in dev and in the build
- `src/language.js`: sends visitors to the language they chose before, or to Dutch; placed first in the head
- `src/effects/consent.js`: cookie bar; Google Analytics loads only on maua.ai and only after Accept

Every link to `#plan` opens the planner. On maua.ai and vercel.app it shows the HubSpot calendar; anywhere else,
such as on localhost, it shows a prototype that books nothing.

The registration form in `src/pages/hackathon/Register.jsx` is not connected: sending only shows where to register.
