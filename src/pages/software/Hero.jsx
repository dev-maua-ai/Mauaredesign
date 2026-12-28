import Header from '../../components/Header.jsx';
import Ring from '../../components/Ring.jsx';
import { useEffect } from 'react';
import { useI18n } from '../../i18n.jsx';
import softwareScene from '../../effects/softwareScene.js';

export default function Hero() {
  const {
    t: { hero: t },
  } = useI18n();
  useEffect(() => softwareScene(), []);
  return (
    <section id="top" className="dark">
      <i id="mos" className="png" />
      <Header />
      <div className="duo">
        <div>
          <h1 aria-label={t.softwareBuiltAroundYourWork}>
            <span aria-hidden="true">
              <i>{t.softwareBuilt}</i>
            </span>
            <span aria-hidden="true">
              <i>{t.aroundYourWork}</i>
            </span>
          </h1>
          <p className="sub">{t.appsDashboardsAndAiAgents}</p>
          <div className="cta">
            <a className="btn" href="https://maua.ai/plan">
              {t.planA20MinuteCall}
            </a>
          </div>
        </div>
        <div id="cell" className="sw3wrap">
          <div className="sc sw3" role="img" aria-label={t.exampleNotesMailsAndMissed}>
            <div className="dev nbk" aria-hidden="true">
              <div className="nbs">
                <div className="nbt">
                  <strong>{t.requests}</strong>
                  <span>{t.example}</span>
                </div>
                <ul className="rq">
                  <li>
                    <b>{t.mrsJansen}</b>
                    <span>{t.callPlannedAt1000}</span>
                    <i>
                      <Ring size={34} />
                    </i>
                  </li>
                  <li>
                    <b>{t.questionByMail}</b>
                    <span>{t.answerIsReady}</span>
                    <i>
                      <Ring size={34} />
                    </i>
                  </li>
                  <li>
                    <b>{t.planning}</b>
                    <span>{t.oneListForEveryone}</span>
                    <i>
                      <Ring size={34} />
                    </i>
                  </li>
                  <li>
                    <b>{t.missedCalls}</b>
                    <span>{t.onTheCallList}</span>
                    <i>
                      <Ring size={34} />
                    </i>
                  </li>
                  <li>
                    <b>{t.openTask}</b>
                    <span>{t.samHasIt}</span>
                    <i>
                      <Ring size={34} />
                    </i>
                  </li>
                  <li>
                    <b>{t.intakeForm}</b>
                    <span>{t.page2IsIn}</span>
                    <i>
                      <Ring size={34} />
                    </i>
                  </li>
                  <li className="ap">
                    <div className="go2" data-s="0">
                      <div className="sw">
                        <span>{t.approve}</span>
                        <span />
                        <span>{t.approved}</span>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="nbb" />
            </div>
            <div aria-hidden="true">
              <div className="nt3 n0 st">{t.callMrsJansenBack}</div>
              <div className="nt3 n1 ma">{t.newMailAnyNewsAbout}</div>
              <div className="nt3 n2 xl">
                <small>{t.planningFinalV7}</small>
                <em />
              </div>
              <div className="nt3 n3 ph">{t.phone3MissedCalls}</div>
              <div className="nt3 n4 st s2">{t.whoDoesThisOne}</div>
              <div className="nt3 n5 pa">{t.intakeFormPage2Is}</div>
              <div className="card k0 wb" data-s="0">
                <strong id="nw">0</strong>
                <div className="sw">
                  <span>{t.peopleAreWaiting}</span>
                  <span>{t.theSoftwareSortsIt}</span>
                  <span>{t.peopleAreWaiting}</span>
                </div>
                <Ring size={66} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
