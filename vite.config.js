import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { createServer, defineConfig } from 'vite';

const root = import.meta.dirname;
const htmlFiles = fs.readdirSync(root).filter((f) => f.endsWith('.html'));

/**
 * Puts the finished HTML of the React page in every .html file, in dev and in the build, so the page is
 * complete before the JavaScript arrives. Also places src/navigation.js in the head: it has to run first.
 */
function prerender() {
  let server;
  let own = false;
  return {
    name: 'maua-prerender',
    configureServer(s) {
      server = s;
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
    transformIndexHtml: {
      order: 'pre',
      async handler(html) {
        const [, lang, page] = html.match(/lang: '(\w+)', page: '(\w+)'/);
        const { render } = await server.ssrLoadModule('/src/prerender.jsx');
        // React adds preload links for the images; they do not belong in the body
        const app = (await render(page, lang)).replace(/^(<link rel="preload"[^>]*>)+/, '');
        const navigation = fs.readFileSync(path.join(root, 'src/navigation.js'), 'utf8');
        return html
          .replace('<!--app-->', () => app)
          .replace('<!--navigation-->', () => `<script>\n${navigation}</script>`);
      },
    },
  };
}

/** The first paint waits for the script, so no scene is ever seen before it is laid out. */
const blockFirstPaint = {
  name: 'maua-block-first-paint',
  enforce: 'post',
  transformIndexHtml: {
    order: 'post',
    handler: (html) => html.replace(/<script type="module" crossorigin/g, '<script type="module" blocking="render" crossorigin'),
  },
};

export default defineConfig({
  plugins: [react(), prerender(), blockFirstPaint],
  build: {
    // The stylesheets are kept exactly as written
    cssMinify: false,
    rollupOptions: { input: htmlFiles.map((f) => path.join(root, f)) },
  },
});
