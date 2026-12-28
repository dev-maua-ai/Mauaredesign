import { renderToString } from 'react-dom/server';
import { I18nProvider } from './i18n.jsx';

const pages = import.meta.glob('./pages/*/index.jsx', { import: 'default' });
const locales = import.meta.glob('./locales/*/*.jsx', { import: 'default' });

export async function render(page, lang) {
  const Page = await pages[`./pages/${page}/index.jsx`]();
  const t = await locales[`./locales/${lang}/${page}.jsx`]();
  return renderToString(
    <I18nProvider t={t} lang={lang} page={page}>
      <Page />
    </I18nProvider>,
  );
}
