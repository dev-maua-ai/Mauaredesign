import { pageHref, useI18n } from '../i18n.jsx';

const SITE = 'https://mauaredesign.vercel.app';
const LOCALE = { en: 'en_GB', id: 'id_ID', nl: 'nl_NL' };

/** Title, description and share preview of a page; the texts are under `meta` in the locale files. */
export default function Head() {
  const { t, lang, page } = useI18n();
  const { meta } = t.articles?.[page] ?? t;
  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="icon" type="image/png" href="/img/maua-favicon.png" />
      <link rel="apple-touch-icon" href="/img/maua-favicon.png" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Maua" />
      <meta property="og:locale" content={LOCALE[lang]} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={`${SITE}/${pageHref(page, lang)}`} />
      <meta property="og:image" content={`${SITE}/img/share.jpg`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      {page === 'home' && <link rel="preload" as="image" href="/img/hand.webp" />}
    </>
  );
}
