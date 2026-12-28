import BrandIcon from '../../components/BrandIcon.jsx';
import { useI18n } from '../../i18n.jsx';

export default function Ask() {
  const {
    t: { ask: t },
  } = useI18n();

  return (
    <section id="ask" className="sec">
      <div className="in">
        <h2>{t.thingsYouCanAskIt}</h2>
        <p className="ld">{t.writeItTheWayYou}</p>
        <div className="pb" role="img" aria-label={t.aPromptBarInWhich}>
          <p>
            <span id="pq">{t.turnYesterdaysSlackIntoA}</span>
            <span className="cr" />
          </p>
          <div className="pf">
            <svg width="30" height="30" viewBox="0 0 26 26">
              <path d="M13 4v18M4 13h18" stroke="#5f5a51" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span id="ps">
              <svg width="26" height="26" viewBox="0 0 20 20">
                <path
                  d="M10 16V4M4.800 9L10 3.800 15.200 9"
                  fill="none"
                  stroke="#fffdf9"
                  strokeWidth="2.200"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>
        <div className="pu" aria-hidden="true">
          <div className="pa">
            <span>{t.appsUsed}</span>
            <b>
              <BrandIcon name="slack" size={26} aria-hidden="true" />
              Slack
            </b>
            <b>
              <BrandIcon name="notion" size={26} aria-hidden="true" />
              Notion
            </b>
          </div>
          <div className="pa">
            <span>{t.appsUsed}</span>
            <b>
              <BrandIcon name="calendly" size={26} aria-hidden="true" />
              Calendly
            </b>
            <b>
              <BrandIcon name="hubspot" size={26} aria-hidden="true" />
              HubSpot
            </b>
            <b>
              <BrandIcon name="notion" size={26} aria-hidden="true" />
              Notion
            </b>
          </div>
          <div className="pa">
            <span>{t.appsUsed}</span>
            <b>
              <BrandIcon name="slack" size={26} aria-hidden="true" />
              Slack
            </b>
            <b>
              <BrandIcon name="notion" size={26} aria-hidden="true" />
              Notion
            </b>
            <b>
              <BrandIcon name="dropbox" size={26} aria-hidden="true" />
              Dropbox
            </b>
          </div>
          <div className="pa">
            <span>{t.appsUsed}</span>
            <b>
              <BrandIcon name="stripe" size={26} aria-hidden="true" />
              Stripe
            </b>
          </div>
        </div>
        <div className="pk">
          <button type="button" aria-pressed="true" data-q={t.turnYesterdaysSlackIntoA}>
            {t.slackToToDoList}
          </button>
          <button type="button" aria-pressed="false" data-q={t.prepareMeForMy14}>
            {t.prepareAMeeting}
          </button>
          <button type="button" aria-pressed="false" data-q={t.whereIsTheLatestVersion}>
            {t.findADocument}
          </button>
          <button type="button" aria-pressed="false" data-q={t.whichInvoicesAreStillOpen}>
            {t.openInvoices}
          </button>
        </div>
      </div>
    </section>
  );
}
