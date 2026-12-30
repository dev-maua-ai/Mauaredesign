import { useI18n } from '../../i18n.jsx';

export default function Services() {
  const {
    t: { services: t },
    href,
  } = useI18n();

  return (
    <section id="services" aria-labelledby="svh">
      <div>
        <h2 id="svh">{t.whatWeDo}</h2>
        <ul className="sv">
          <li>
            <i className="fl" aria-hidden="true" style={{ backgroundImage: 'url(/img/sk-flip-book.webp)' }} />
            <h3>{t.trainingAndConsultancy}</h3>
            <p className="eg">{t.forExampleATeamOf}</p>
            <p>{t.boardsTeamsAndWholeOrganisations}</p>
            <a className="sl" href={href('training')}>
              {t.seeTrainingAndConsultancy}
            </a>
          </li>
          <li>
            <i
              className="fl"
              aria-hidden="true"
              style={{ backgroundImage: 'url(/img/sk-flip-watch.webp)' }}
            />
            <h3>{t.supportAndDevelopment}</h3>
            <p className="eg">{t.hostingUpdatesAndSupportWith}</p>
            <p>{t.ourDevelopersWorkAsYour}</p>
            <a className="sl" href={href('clientSide')}>
              {t.seeWhatTheTeamDoes}
            </a>
          </li>
          <li>
            <i
              className="fl"
              aria-hidden="true"
              style={{ backgroundImage: 'url(/img/sk-flip-tools.webp)' }}
            />
            <h3>{t.softwareDevelopment}</h3>
            <p className="eg">{t.forExampleAnAppStore}</p>
            <dl>
              <div>
                <dt>{t.compliance}</dt>
                <dd>{t.gdprDpaAiActAnd}</dd>
              </div>
              <div>
                <dt>AI</dt>
                <dd>{t.agentsThatFillYourSystems}</dd>
              </div>
            </dl>
            <a className="sl" href={href('software')}>
              {t.seeHowWeBuild}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
