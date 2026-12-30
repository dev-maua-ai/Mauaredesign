import { createContext, useContext } from 'react';
import { pageHref } from './routes.js';

export { pageHref };

const I18nContext = createContext(null);

export function I18nProvider({ t, lang, page, children }) {
  const href = (target, hash) => pageHref(target, lang, hash);
  return <I18nContext.Provider value={{ t, lang, page, href }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
