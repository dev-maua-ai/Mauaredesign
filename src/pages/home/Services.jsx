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
            <img src="/img/svc-book.webp" alt="" width="440" height="440" loading="lazy" />
            <h3>{t.trainingAndConsultancy}</h3>
            <p className="eg">{t.forExampleATeamOf}</p>
            <p>{t.boardsTeamsAndWholeOrganisations}</p>
            <a className="sl" href={href('training')}>
              {t.seeTrainingAndConsultancy}
            </a>
          </li>
          <li>
            <img src="/img/svc-watch.webp" alt="" width="440" height="440" loading="lazy" />
            <h3>{t.clientSide}</h3>
            <p className="eg">{t.hostingUpdatesAndAnSla}</p>
            <p>{t.ourDevelopersWorkAsYour}</p>
            <a className="sl" href={href('clientSide')}>
              {t.seeWhatTheTeamDoes}
            </a>
          </li>
          <li>
            <img src="/img/svc-tools.webp" alt="" width="440" height="440" loading="lazy" />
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
              <div>
                <dt>{t.apps}</dt>
                <dd>{t.appsForAppStoreOr}</dd>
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
