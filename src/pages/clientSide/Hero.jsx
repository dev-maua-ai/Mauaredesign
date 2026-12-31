import Header from '../../components/Header.jsx';
import Ring from '../../components/Ring.jsx';
import { useEffect } from 'react';
import { useI18n } from '../../i18n.jsx';
import clientSideScene from '../../effects/clientSideScene.js';
import mosaic from '../../effects/mosaic.js';

export default function Hero() {
  const {
    t: { hero: t },
  } = useI18n();
  useEffect(() => clientSideScene(), []);
  useEffect(() => mosaic(), []);
  return (
    <section id="top" className="dark">
      <i id="mos" className="png" />
      <Header />
      <div className="duo">
        <div>
          <h1 aria-label={t.ourDevelopersWorkAsYour}>
            <span aria-hidden="true">
              <i>{t.ourDevelopers}</i>
            </span>
            <span aria-hidden="true">
              <i>{t.workAsYourTeam}</i>
            </span>
          </h1>
          <p className="sub">{t.theyKeepBuildingReleaseNew}</p>
          <div className="cta">
            <a className="btn" href="#plan">
              {t.scheduleACall}
            </a>
          </div>
        </div>
        <div id="cell" className="cs2wrap">
          <div className="sc cs2" role="img" aria-label={t.exampleAClientAsksAbout}>
            <div className="dev phn" aria-hidden="true">
              <div className="phs">
                <i />
                <div className="pht">9:41</div>
                <div className="phh">
                  <img src="/img/maua-favicon.png" alt="" width="56" height="56" />
                  <div>
                    <strong>{t.mauaTeam}</strong>
                    <span>{t.yourExternalTeam}</span>
                  </div>
                </div>
                <div className="phc">
                  <div className="it">
                    <div>
                      <div className="b">{t.newsSaysPhp2shellIsAttacking}</div>
                    </div>
                  </div>
                  <div className="it">
                    <div>
                      <div className="in2 ty">
                        <span className="dts">
                          <u />
                          <u />
                          <u />
                        </span>
                        <span>{t.noWeUpdatedYourPhp}</span>
                      </div>
                    </div>
                  </div>
                  <div className="it">
                    <div>
                      <div className="bx2">
                        <div className="row" data-s="0">
                          <span className="sw">
                            <span />
                            <span>{t.checkingYourVersion}</span>
                            <span>{t.phpIsUpToDate}</span>
                          </span>
                          <Ring size={26} />
                        </div>
                        <div className="row" data-s="0">
                          <span className="sw">
                            <span />
                            <span>{t.checkingTheFix}</span>
                            <span>{t.php2shellFixInstalled}</span>
                          </span>
                          <Ring size={26} />
                        </div>
                        <div className="row" data-s="0">
                          <span className="sw">
                            <span />
                            <span>{t.checkingForAttacks}</span>
                            <span>{t.noSignOfAttack}</span>
                          </span>
                          <Ring size={26} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="it">
                    <div>
                      <div className="in2">
                        <span>{t.youreSafeFromPhp2shell}</span>
                      </div>
                    </div>
                  </div>
                  <div className="it">
                    <div>
                      <div className="b">{t.ohWhatAReliefThank}</div>
                    </div>
                  </div>
                </div>
                <div className="phf">
                  <span>{t.message}</span>
                  <b>
                    <svg width="22" height="22" viewBox="0 0 20 20">
                      <path
                        d="M10 16V4M4.800 9L10 3.800 15.200 9"
                        fill="none"
                        stroke="#fffdf9"
                        strokeWidth="2.300"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </b>
                </div>
              </div>
            </div>
            <div aria-hidden="true">
              <div className="card k0" data-s="0">
                <div className="r">
                  <span className="tile own">
                    <svg
                      width="38"
                      height="38"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fffdf9"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 5h16v11h-9l-5 4v-4H4Z" />
                    </svg>
                  </span>
                  <Ring size={50} />
                </div>
                <b>{t.within4WorkingHours}</b>
                <div className="sw">
                  <span>{t.yourQuestion}</span>
                  <span>{t.reading}</span>
                  <span>{t.aPersonAnswers}</span>
                </div>
              </div>
              <div className="card k1" data-s="0">
                <div className="r">
                  <span className="tile own">
                    <svg
                      width="38"
                      height="38"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fffdf9"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M14.500 6.500a4.500 4.500 0 0 1 6-1.500l-3 3 .5 2 2 .5 1.500-3a5 5 0 0 1-7 5L8 19a2.500 2.500 0 0 1-3.500-3.500L11 9" />
                    </svg>
                  </span>
                  <Ring size={50} />
                </div>
                <b>{t.usuallyWithin24Hours}</b>
                <div className="sw">
                  <span>{t.smallJob}</span>
                  <span>{t.fixing}</span>
                  <span>{t.smallJobDone}</span>
                </div>
              </div>
              <div className="card k2" data-s="0">
                <div className="r">
                  <span className="tile own">
                    <svg
                      width="38"
                      height="38"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fffdf9"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 3l8 3v6c0 5-3.500 7.800-8 9.500C7.500 19.800 4 17 4 12V6Z" />
                    </svg>
                  </span>
                  <Ring size={50} />
                </div>
                <b>{t.allTheTime}</b>
                <div className="sw">
                  <span>{t.updatesAndSecurity}</span>
                  <span>{t.updating}</span>
                  <span>{t.safeAndUpToDate}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
