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

/** Address of a page in a language, e.g. pageHref('news', 'id', '#faculty') -> news-id.html#faculty */
export const pageHref = (page, lang, hash = '') => `${FILES[page]}${SUFFIX[lang]}.html${hash}`;

/** Every address of the site: { 'news-id.html': { page: 'news', lang: 'id', name: 'news' }, ... } */
export const routes = Object.fromEntries(
  Object.entries(FILES).flatMap(([page, name]) =>
    Object.keys(SUFFIX).map((lang) => [pageHref(page, lang), { page, lang, name }]),
  ),
);
