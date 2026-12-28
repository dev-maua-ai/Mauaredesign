# Maua homepage

React (Vite) version of the Maua website: 7 pages in English, Indonesian and Dutch.

    npm install
    npm run dev       # development
    npm run build     # finished site in dist/
    npm run preview   # view dist/

- `*.html`: one small file per page and language; the addresses of the site
- `src/pages`, `src/components`: the sections as React components
- `src/locales/{en,id,nl}`: all text
- `src/effects`: animations and interaction, started from the components
- `src/styles`: stylesheets; `src/styles/pages` sets the order per page
- `vite.config.js`: renders every page to HTML in advance, in dev and in the build

To send the planner form by a mail service, set `SEND` in `src/effects/planDialog.js`.
While it is empty, the visitor's own mail app opens.
