import BrandIcon from '../../components/BrandIcon.jsx';
import Ring from '../../components/Ring.jsx';
import { useI18n } from '../../i18n.jsx';

export default function Flow() {
  const {
    t: { flow: t },
  } = useI18n();

  return (
    <section id="flow" className="sec dark">
      <div className="in">
        <h2>{t.buildAProcessOnceAnd}</h2>
        <p className="ld">{t.toolwireWorksWithSkills}</p>
        <div className="chain">
          <svg className="cab" aria-hidden="true" />
          <ol>
            <li className="n" data-s="0">
              <div className="nt">
                <span className="ti">
                  <BrandIcon name="slack" size={28} aria-hidden="true" />
                </span>
                <span>Slack</span>
                <Ring size={30} aria-hidden="true" />
              </div>
              <b>{t.newMessageInNewClients}</b>
              <div className="sw">
                <span>{t.startsIt}</span>
                <span>{t.listening}</span>
                <span>{t.theContractIsSigned}</span>
              </div>
            </li>
            <li className="n" data-s="0">
              <div className="nt">
                <span className="ti own">
                  <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M3.500 5H20.500L14 12.700V19L10 21V12.700Z"
                      fill="none"
                      stroke="#fffdf9"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>Filter</span>
                <Ring size={30} aria-hidden="true" />
              </div>
              <b>{t.onlyWhenItSaysSigned}</b>
              <div className="sw">
                <span>{t.step1}</span>
                <span>{t.checkingTheMessage}</span>
                <span>{t.itSaysSigned}</span>
              </div>
            </li>
            <li className="n" data-s="0">
              <div className="nt">
                <span className="ti">
                  <BrandIcon name="notion" size={28} aria-hidden="true" />
                </span>
                <span>Notion</span>
                <Ring size={30} aria-hidden="true" />
              </div>
              <b>{t.createAClientPage}</b>
              <div className="sw">
                <span>{t.step2}</span>
                <span>{t.writingThePage}</span>
                <span>{t.pageCreated}</span>
              </div>
            </li>
            <li className="n" data-s="0">
              <div className="nt">
                <span className="ti">
                  <BrandIcon name="linear" size={28} aria-hidden="true" />
                </span>
                <span>Linear</span>
                <Ring size={30} aria-hidden="true" />
              </div>
              <b>{t.createTheFirstTask}</b>
              <div className="sw">
                <span>{t.step3}</span>
                <span>{t.addingTheTask}</span>
                <span>{t.taskAdded}</span>
              </div>
            </li>
            <li className="n" data-s="0">
              <div className="nt">
                <span className="ti">
                  <BrandIcon name="hubspot" size={28} aria-hidden="true" />
                </span>
                <span>HubSpot</span>
                <Ring size={30} aria-hidden="true" />
              </div>
              <b>{t.updateTheContact}</b>
              <div className="sw">
                <span>{t.step4}</span>
                <span>{t.updatingTheContact}</span>
                <span>{t.markedAsClient}</span>
              </div>
            </li>
            <li className="n" data-s="0">
              <div className="nt">
                <span className="ti">
                  <BrandIcon name="slack" size={28} aria-hidden="true" />
                </span>
                <span>Slack</span>
                <Ring size={30} aria-hidden="true" />
              </div>
              <b>{t.postInTeam}</b>
              <div className="sw">
                <span>{t.step5}</span>
                <span>{t.tellingTheTeam}</span>
                <span>{t.postedInTeam}</span>
              </div>
            </li>
          </ol>
        </div>
        <div className="runbar">
          <button type="button" id="run">
            {t.runIt}
          </button>
          <p id="log" aria-live="polite">
            {t.exampleWhatHappensWhenA}
          </p>
        </div>
        <div className="two">
          <p>{t.byItselfItStartsWhen}</p>
          <p>{t.whenYouSaySoAsk}</p>
        </div>
      </div>
    </section>
  );
}
