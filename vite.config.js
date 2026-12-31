import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { createServer, defineConfig } from 'vite';
import { routes } from './src/routes.js';

const root = import.meta.dirname;
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

/**
 * Makes every address in src/routes.js out of the one index.html, in dev and in the build. Each page gets the
 * finished HTML of its React components, so it is complete before the JavaScript arrives. src/language.js and
 * src/navigation.js are placed in the head: they have to run first.
 */
function pages() {
  let server;
  let own = false;

  const html = async (file) => {
    const { page, view, lang, name } = routes[file];
    const { render } = await server.ssrLoadModule('/src/prerender.jsx');
    const { head, app } = await render(page, lang);
    const entry = `<script type="module">
      import { mount } from '/src/main.jsx';
      import Page from '/src/pages/${view}/index.jsx';
      import t from '/src/locales/${lang}/${view}.jsx';
      mount({ Page, t, lang: '${lang}', page: '${page}' });
    </script>`;
    return read('index.html')
      .replace(/<html><!--.*?-->/, `<html lang="${lang}" data-page="${view}">`)
      .replace('<!--language-->', () => `<script data-page="${name}">\n${read('src/language.js')}</script>`)
      .replace('<!--navigation-->', () => `<script>\n${read('src/navigation.js')}</script>`)
      .replace('<!--head-->', () => head)
      .replace('<!--entry-->', () => entry)
      .replace('<!--app-->', () => app);
  };
  /** 'news-id.html' for the id of a page in the root folder; only index.html exists on disk */
  const routeOf = (id) => {
    const file = path.basename(id);
    return routes[file] && path.resolve(root, file) === path.resolve(root, id) ? file : null;
  };

  return {
    name: 'maua-pages',
    enforce: 'pre',
    configureServer(s) {
      server = s;
      s.middlewares.use(async (req, res, next) => {
        const url = req.url.split('?')[0];
        const file = url === '/' ? 'index.html' : url.slice(1);
        if (!routes[file] || req.url.includes('html-proxy')) return next();
        try {
          const body = await s.transformIndexHtml(`/${file}`, await html(file));
          res.setHeader('Content-Type', 'text/html');
          res.end(body);
        } catch (e) {
          next(e);
        }
      });
    },
    async buildStart() {
      if (server) return;
      own = true;
      server = await createServer({
        root,
        configFile: false,
        appType: 'custom',
        logLevel: 'error',
        plugins: [react()],
        server: { middlewareMode: true, hmr: false, ws: false },
        optimizeDeps: { noDiscovery: true },
      });
    },
    async buildEnd() {
      if (own) await server.close();
    },
    resolveId(id) {
      const file = own && routeOf(id);
      return file ? path.join(root, file).replaceAll('\\', '/') : null;
    },
    load(id) {
      const file = own && routeOf(id);
      return file ? html(file) : null;
    },
  };
}

/** The first paint waits for the script, so no scene is ever seen before it is laid out. */
const blockFirstPaint = {
  name: 'maua-block-first-paint',
  enforce: 'post',
  transformIndexHtml: {
    order: 'post',
    handler: (html) =>
      html.replace(
        /<script type="module" crossorigin/g,
        '<script type="module" blocking="render" crossorigin',
      ),
  },
};

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), pages(), blockFirstPaint],
  // The pages do not exist as files, so dev has to be told where the code starts
  optimizeDeps: { entries: ['src/main.jsx', 'src/pages/*/index.jsx'] },
  build: {
    // The stylesheet is kept exactly as written
    cssMinify: false,
    rollupOptions: { input: Object.keys(routes).map((file) => path.join(root, file)) },
  },
});
