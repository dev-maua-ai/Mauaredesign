import { useEffect } from 'react';
import { useI18n } from '../i18n.jsx';
import backToTop from '../effects/backToTop.js';
import consent from '../effects/consent.js';

export default function Footer() {
  const {
    t: { footer: t },
    href,
  } = useI18n();
  useEffect(() => backToTop(), []);
  useEffect(() => consent(), []);
  return (
    <footer className="dark ftr">
      <div>
        <img src="/img/logo-cream.png" alt="Maua" width="96" height="18" />
        <nav aria-label={t.footer}>
          <a href={href('news')}>{t.news}</a>
          <a href={href('contact')}>{t.contact}</a>
          <a href="https://maua.ai/privacy">{t.privacy}</a>
          <a href="https://maua.ai/terms">{t.terms}</a>
          <a href="https://maua.ai/data-processing-agreement">DPA</a>
          <button type="button" data-maua-consent-open="">
            {t.cookieSettings}
          </button>
        </nav>
        <address>{t.mauaIsATradeName}</address>
        <div className="fb0">
          <span>{t.partOfDuranGroup2026}</span>
          <button className="topb" type="button" aria-label={t.backToTop}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20V4.500M5 11.500l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
