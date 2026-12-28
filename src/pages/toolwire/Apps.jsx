import { Fragment } from 'react';
import BrandIcon from '../../components/BrandIcon.jsx';
import { useI18n } from '../../i18n.jsx';

export default function Apps() {
  const {
    t: { apps: t },
  } = useI18n();

  return (
    <section id="apps" className="sec" aria-labelledby="ah">
      <div className="in">
        <div>
          <h2 id="ah">{t.plugInTheAppsYou}</h2>
          <p className="ld">{t.youSignInOnceWith}</p>
        </div>
        <a href="https://toolwire.maua.ai/toolkits">{t.seeAll440Apps}</a>
      </div>
      <div className="lane">
        <ul>
          {Array.from({ length: 4 }, (_, copy) => (
            <Fragment key={copy}>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="slack" size={34} aria-hidden="true" />
                </span>
                Slack
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="notion" size={34} aria-hidden="true" />
                </span>
                Notion
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="github" size={34} aria-hidden="true" />
                </span>
                GitHub
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="stripe" size={34} aria-hidden="true" />
                </span>
                Stripe
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="jira" size={34} aria-hidden="true" />
                </span>
                Jira
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="figma" size={34} aria-hidden="true" />
                </span>
                Figma
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="telegram" size={34} aria-hidden="true" />
                </span>
                Telegram
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="todoist" size={34} aria-hidden="true" />
                </span>
                Todoist
              </li>
            </Fragment>
          ))}
        </ul>
      </div>
      <div className="lane">
        <ul>
          {Array.from({ length: 4 }, (_, copy) => (
            <Fragment key={copy}>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="hubspot" size={34} aria-hidden="true" />
                </span>
                HubSpot
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="sentry" size={34} aria-hidden="true" />
                </span>
                Sentry
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="zoom" size={34} aria-hidden="true" />
                </span>
                Zoom
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="airtable" size={34} aria-hidden="true" />
                </span>
                Airtable
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="linear" size={34} aria-hidden="true" />
                </span>
                Linear
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="calendly" size={34} aria-hidden="true" />
                </span>
                Calendly
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="shopify" size={34} aria-hidden="true" />
                </span>
                Shopify
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="asana" size={34} aria-hidden="true" />
                </span>
                Asana
              </li>
            </Fragment>
          ))}
        </ul>
      </div>
      <div className="lane">
        <ul>
          {Array.from({ length: 4 }, (_, copy) => (
            <Fragment key={copy}>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="discord" size={34} aria-hidden="true" />
                </span>
                Discord
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="confluence" size={34} aria-hidden="true" />
                </span>
                Confluence
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="dropbox" size={34} aria-hidden="true" />
                </span>
                Dropbox
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="clickup" size={34} aria-hidden="true" />
                </span>
                ClickUp
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="mailchimp" size={34} aria-hidden="true" />
                </span>
                Mailchimp
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="gitlab" size={34} aria-hidden="true" />
                </span>
                GitLab
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <BrandIcon name="supabase" size={34} aria-hidden="true" />
                </span>
                Supabase
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <span>
                  <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M24 22.525H0l12-21.05 12 21.05z" fill="#000" />
                  </svg>
                </span>
                Vercel
              </li>
            </Fragment>
          ))}
        </ul>
      </div>
    </section>
  );
}
