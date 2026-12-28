import { useI18n } from '../../i18n.jsx';

export default function WhoWeTrain() {
  const {
    t: { whoWeTrain: t },
  } = useI18n();

  return (
    <section className="sec">
      <div className="in">
        <h2>{t.whoWeTrain}</h2>
        <ul className="way">
          <li>
            <h3>{t.yourBoard}</h3>
            <p>{t.directorsPlayThroughTheDecisions}</p>
          </li>
          <li>
            <h3>{t.yourTeam}</h3>
            <p>{t.aTeamOfTwoTo}</p>
            <a href="https://maua.ai/ai-zero-to-hero">{t.readThePaper}</a>
          </li>
          <li>
            <h3>{t.yourWholeOrganisation}</h3>
            <p>{t.everyoneLearnsToUseAi}</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
