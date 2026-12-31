import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import Head from './components/Head.jsx';
import { I18nProvider } from './i18n.jsx';
import { viewOf } from './routes.js';

const pages = import.meta.glob('./pages/*/index.jsx', { import: 'default' });
const locales = import.meta.glob('./locales/*/*.jsx', { import: 'default' });

/** The HTML of a page in a language: `head` for the <head>, `app` for the body. */
export async function render(page, lang) {
  const Page = await pages[`./pages/${viewOf(page)}/index.jsx`]();
  const t = await locales[`./locales/${lang}/${viewOf(page)}.jsx`]();
  const wrap = (child) => (
    <I18nProvider t={t} lang={lang} page={page}>
      {child}
    </I18nProvider>
  );
  return {
    head: renderToStaticMarkup(wrap(<Head />)),
    // React adds preload links for the images; they do not belong in the body
    app: renderToString(wrap(<Page />)).replace(/^(<link rel="preload"[^>]*>)+/, ''),
  };
}
