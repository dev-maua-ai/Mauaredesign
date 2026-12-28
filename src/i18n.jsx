import { createContext, useContext } from 'react';

const SUFFIX = { en: '', id: '-id', nl: '-nl' };
const FILES = {
  home: 'index',
  clientSide: 'client-side',
  contact: 'contact',
  news: 'news',
  software: 'software',
  toolwire: 'toolwire',
  training: 'training',
};

/** File name of a page in a language, e.g. pageHref('news', 'id', '#faculty') -> news-id.html#faculty */
export const pageHref = (page, lang, hash = '') => `${FILES[page]}${SUFFIX[lang]}.html${hash}`;

const I18nContext = createContext(null);

export function I18nProvider({ t, lang, page, children }) {
  const href = (target, hash) => pageHref(target, lang, hash);
  return <I18nContext.Provider value={{ t, lang, page, href }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
