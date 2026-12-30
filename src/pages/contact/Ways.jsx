import { useI18n } from '../../i18n.jsx';

export default function Ways() {
  const {
    t: { ways: t },
  } = useI18n();

  return (
    <main id="ways">
      <div>
        <a href="#plan">
          <span>{t.forOrganisations}</span>
          <h2>{t.callCharlie}</h2>
          <p>{t.youLeaveWithAProposal}</p>
          <b>{t.scheduleACall}</b>
        </a>
        <a href={t.httpsWaMe3197010251603Text}>
          <span>{t.forAPracticeStudioOr}</span>
          <h2>WhatsApp</h2>
          <p>{t.sendTheDigitalJobYou}</p>
          <b>{t.sendYourFirstTask}</b>
        </a>
        <a href="mailto:hi@maua.ai">
          <span>{t.forEverythingElse}</span>
          <h2>{t.email}</h2>
          <p>{t.attachmentsPartnershipsPressOrA}</p>
          <b className="lc">hi@maua.ai</b>
        </a>
      </div>
    </main>
  );
}
