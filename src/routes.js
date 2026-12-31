const SUFFIX = { en: '', id: '-id', nl: '-nl' };
const FILES = {
  home: 'index',
  clientSide: 'client-side',
  contact: 'contact',
  hackathon: 'hackathon',
  news: 'news',
  newsFaculty: 'news-faculty',
  newsHackathon: 'news-hackathon',
  newsSolo: 'news-solo',
  newsStudentTest: 'news-student-test',
  software: 'software',
  toolwire: 'toolwire',
  training: 'training',
};
/** News stories: they share the folder src/pages/article and the texts in src/locales/{language}/article.jsx */
const ARTICLES = ['newsFaculty', 'newsHackathon', 'newsSolo', 'newsStudentTest'];

/** Address of a page in a language, e.g. pageHref('news', 'id', '#faculty') -> news-id.html#faculty */
export const pageHref = (page, lang, hash = '') => `${FILES[page]}${SUFFIX[lang]}.html${hash}`;

/** The folder in src/pages, and the locale file, that a page is made from */
export const viewOf = (page) => (ARTICLES.includes(page) ? 'article' : page);

/** Every address of the site: { 'news-id.html': { page: 'news', view: 'news', lang: 'id', name: 'news' }, ... } */
export const routes = Object.fromEntries(
  Object.entries(FILES).flatMap(([page, name]) =>
    Object.keys(SUFFIX).map((lang) => [pageHref(page, lang), { page, view: viewOf(page), lang, name }]),
  ),
);
