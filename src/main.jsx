import { useEffect } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { I18nProvider } from './i18n.jsx';

function App({ Page, ...i18n }) {
  // Runs after the effects of every section, so the scenes are in place before they become visible
  useEffect(() => document.documentElement.classList.remove('boot'), []);
  return (
    <I18nProvider {...i18n}>
      <Page />
    </I18nProvider>
  );
}

/*
 * The HTML of each page is rendered in advance (see vite.config.js); here React takes it over.
 * The scenes in src/effects drive the DOM directly and are started once per page load,
 * so there is no <StrictMode>: it would start every one of them twice.
 */
export const mount = (props) => hydrateRoot(document.getElementById('root'), <App {...props} />);
