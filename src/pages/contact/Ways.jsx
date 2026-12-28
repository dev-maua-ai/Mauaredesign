import { useI18n } from '../../i18n.jsx';

export default function Ways() {
  const {
    t: { ways: t },
  } = useI18n();

  return (
    <main id="ways">
      <div>
        <a href="https://maua.ai/plan">
          <span>{t.forOrganisations}</span>
          <h2>{t.callCharlie}</h2>
          <p>{t.youLeaveWithAProposal}</p>
          <b>{t.planA20MinuteCall}</b>
        </a>
        <a href="https://wa.me/3197010251603?text=Hi%20Maua!%20Here%27s%20my%20first%20task%3A%20">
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
