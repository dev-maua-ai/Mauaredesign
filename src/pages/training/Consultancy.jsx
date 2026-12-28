import { useI18n } from '../../i18n.jsx';

export default function Consultancy() {
  const {
    t: { consultancy: t },
  } = useI18n();

  return (
    <section id="consultancy" className="sec dark" aria-labelledby="ch">
      <div className="in">
        <div>
          <h2 id="ch">{t.consultancy}</h2>
          <h3>{t.adviceOnPaperBeforeYou}</h3>
          <p>{t.notEveryTaskNeedsAi}</p>
          <dl>
            <div>
              <dt>{t.value}</dt>
              <dd>{t.whichTasksCostYourTeam}</dd>
            </div>
            <div>
              <dt>{t.risk}</dt>
              <dd>{t.whatTheAiActAnd}</dd>
            </div>
            <div>
              <dt>{t.control}</dt>
              <dd>{t.whoChecksWhoDecidesAnd}</dd>
            </div>
            <div>
              <dt>{t.plan}</dt>
              <dd>{t.whereToStartWhatComes}</dd>
            </div>
          </dl>
        </div>
        <article className="adv" aria-label={t.exampleOfAWrittenAdvice}>
          <header>
            <strong>{t.adviceNote}</strong>
            <span>{t.example}</span>
          </header>
          <div className="aq">
            <span>{t.question}</span>
            <p>{t.whereCanAiHelpUs}</p>
          </div>
          <div className="at">
            <div className="ar" style={{ '--i': '0' }}>
              <div>
                <strong>{t.summariseIncomingRequests}</strong>
                <em>{t.likelyNotHighRisk}</em>
                <p>{t.startHereACaseWorker}</p>
              </div>
              <svg viewBox="0 0 40 34" aria-hidden="true">
                <path pathLength="100" d="M4 19C8 22 11 26 14 31C19 19 26 9 37 3" />
              </svg>
            </div>
            <div className="ar" style={{ '--i': '1' }}>
              <div>
                <strong>{t.draftRepliesToClients}</strong>
                <em>{t.likelyNotHighRisk}</em>
                <p>{t.yesAPersonApprovesEach}</p>
              </div>
              <svg viewBox="0 0 40 34" aria-hidden="true">
                <path pathLength="100" d="M4 19C8 22 11 26 14 31C19 19 26 9 37 3" />
              </svg>
            </div>
            <div className="ar n" style={{ '--i': '2' }}>
              <div>
                <strong>{t.decideWhoGetsCare}</strong>
                <em>{t.highRiskAnnexIii}</em>
                <p>{t.noKeepThisDecisionWith}</p>
              </div>
              <svg viewBox="0 0 40 34" aria-hidden="true">
                <path pathLength="100" d="M7 4C15 12 24 21 34 31" />
                <path pathLength="100" d="M33 3C25 12 16 21 6 31" />
              </svg>
            </div>
          </div>
          <div className="af">
            <div>
              <span>{t.arrangeFirst}</span>
              <ul>
                <li>{t.privacyAssessmentDpia}</li>
                <li>{t.processingAgreementDataInThe}</li>
                <li>{t.aiTrainingForEveryoneWho}</li>
              </ul>
            </div>
            <div>
              <span>{t.firstStep}</span>
              <p>{t.tryTheSummariesWithOne}</p>
            </div>
          </div>
          <footer>{t.basedOnTheAiAct}</footer>
        </article>
      </div>
    </section>
  );
}
