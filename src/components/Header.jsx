import { useEffect } from 'react';
import { pageHref, useI18n } from '../i18n.jsx';
import { viewOf } from '../routes.js';
import header from '../effects/header.js';

const LANGUAGES = [
  ['en', 'English'],
  ['nl', 'Nederlands'],
  ['id', 'Bahasa Indonesia'],
];

export default function Header() {
  const {
    t: { header: t },
    lang,
    page,
    href,
  } = useI18n();
  const home = page === 'home';
  const current = (target) => (page === target ? 'page' : undefined);
  // On a news story, News is where you are but still a link to all news
  const inNews = viewOf(page) === 'article' ? 'true' : current('news');
  useEffect(() => header(home), [home]);

  return (
    <header className={page === 'training' ? 'top keep' : 'top'}>
      <a href={home ? '#top' : href('home')} aria-label={home ? 'Maua' : t.home}>
        <img id="logo" src="/img/logo-cream.png" alt="Maua" width="480" height="91" />
      </a>
      <nav aria-label={t.main}>
        <a href={href('toolwire')} aria-current={current('toolwire')} data-sec="toolwire">
          Toolwire
        </a>
        <a href={href('training')} aria-current={current('training')} data-sec="training">
          {t.training}
        </a>
        <details className={page === 'software' || page === 'clientSide' ? 'sol cur' : 'sol'}>
          <summary>{t.ourSolutions}</summary>
          <div className="mp">
            <div>
              <a className="mh" aria-current={current('software')} href={href('software')}>
                <b>{t.softwareDevelopment}</b>
                <span>{t.weBuildWhatYourTeam}</span>
              </a>
              <ul className="m3">
                <li>
                  <b>{t.compliance}</b>
                  <span>{t.contractsAndStorageInOrder}</span>
                </li>
                <li>
                  <b>AI</b>
                  <span>{t.agentsThatDoTheRepeat}</span>
                </li>
                <li>
                  <b>{t.apps}</b>
                  <span>{t.appsDashboardsAndPortals}</span>
                </li>
              </ul>
            </div>
            <div>
              <a className="mh" aria-current={current('clientSide')} href={href('clientSide')}>
                <b>{t.supportAndDevelopment}</b>
                <span>{t.ourDevelopersWorkAsYour}</span>
              </a>
              <ul>
                <li>{t.hostingAndSecurityUpdates}</li>
                <li>{t.supportWithClearResponseTimes}</li>
                <li>{t.oneNewAgentEveryMonth}</li>
              </ul>
            </div>
          </div>
        </details>
        <a href={home ? '#research' : href('home', '#research')}>{t.aboutUs}</a>
        <a href={href('news')} aria-current={inNews} data-sec="news">
          {t.news}
        </a>
        <a href={href('contact')} aria-current={current('contact')}>
          {t.contact}
        </a>
      </nav>
      <button id="mb" type="button" aria-expanded="false">
        Menu
        <svg width="22" height="14" aria-hidden="true">
          <path d="M1 3h20M1 11h20" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      </button>
      <div className="rt">
        <details className="lng">
          <summary aria-label={t.language}>
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9.500" />
              <path d="M2.500 12h19M12 2.500c6 6 6 13 0 19c-6-6-6-13 0-19Z" />
            </svg>
            <span>{lang.toUpperCase()}</span>
          </summary>
          <div>
            {LANGUAGES.map(([code, name]) =>
              code === lang ? (
                <b key={code} aria-current="true">
                  {name}
                  <i>{code.toUpperCase()}</i>
                </b>
              ) : (
                <a key={code} href={pageHref(page, code)} lang={code} hrefLang={code}>
                  {name}
                  <i>{code.toUpperCase()}</i>
                </a>
              ),
            )}
          </div>
        </details>
        {page === 'toolwire' ? (
          <>
            <a className="go" href="https://toolwire.maua.ai/signup">
              {t.useToolwireNow}
            </a>
            <a href="https://toolwire.maua.ai/login">{t.logIn}</a>
          </>
        ) : (
          <>
            <a className="go" href="#plan">
              {t.scheduleACall}
            </a>
            <a href="https://app.maua.ai">{t.logIn}</a>
          </>
        )}
      </div>
    </header>
  );
}
