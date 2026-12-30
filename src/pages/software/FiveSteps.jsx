import Ring from '../../components/Ring.jsx';
import { useEffect } from 'react';
import { useI18n } from '../../i18n.jsx';
import fiveSteps from '../../effects/fiveSteps.js';

export default function FiveSteps() {
  const {
    t: { fiveSteps: t },
  } = useI18n();
  useEffect(() => fiveSteps(), []);
  return (
    <section className="s1 dark" id="five">
      <div>
        <h2>{t.fiveStepsForEveryAgent}</h2>
        <div className="f5">
          <div className="fs5" aria-hidden="true">
            <div className="fv">
              <div className="sl5 on">
                <div className="pn p1">
                  <div className="ph5">
                    <strong>{t.whereDoesTheTimeGo}</strong>
                    <span>{t.example}</span>
                  </div>
                  <div className="pb5">
                    <div className="rw bz bar top" data-s="0">
                      <span>{t.retypingRequests}</span>
                      <i className="br" style={{ '--w': '94%' }} />
                    </div>
                    <div className="rw bz bar" data-s="0">
                      <span>{t.lookingThingsUp}</span>
                      <i className="br" style={{ '--w': '61%' }} />
                    </div>
                    <div className="rw bz bar" data-s="0">
                      <span>{t.planning}</span>
                      <i className="br" style={{ '--w': '38%' }} />
                    </div>
                    <div className="tg">{t.startHere}</div>
                  </div>
                </div>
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
                        <path d="M12 3c.9 5.200 3.800 8.100 9 9-5.200.9-8.100 3.800-9 9-.9-5.200-3.800-8.100-9-9 5.200-.9 8.100-3.800 9-9Z" />
                      </svg>
                    </span>
                    <Ring size={50} />
                  </div>
                  <b>{t.firstAgent}</b>
                  <div className="sw">
                    <span>{t.ready}</span>
                    <span>{t.choosing}</span>
                    <span>{t.chosen}</span>
                  </div>
                </div>
              </div>
              <div className="sl5">
                <div className="pn p2">
                  <div className="ph5">
                    <strong>{t.whatDoesItHaveTo}</strong>
                    <span>{t.example}</span>
                  </div>
                  <div className="pb5">
                    <div className="rw bz ck5" data-s="0">
                      <span>{t.dataStoredInTheEu}</span>
                      <svg className="cb5" width="42" height="42" viewBox="0 0 24 24">
                        <rect x="2" y="2" width="20" height="20" rx="5" />
                        <path pathLength="1" d="M7 12.500l3.500 3.500L17.500 8.500" />
                      </svg>
                    </div>
                    <div className="rw bz ck5" data-s="0">
                      <span>{t.aPersonApproves}</span>
                      <svg className="cb5" width="42" height="42" viewBox="0 0 24 24">
                        <rect x="2" y="2" width="20" height="20" rx="5" />
                        <path pathLength="1" d="M7 12.500l3.500 3.500L17.500 8.500" />
                      </svg>
                    </div>
                    <div className="rw bz ck5" data-s="0">
                      <span>{t.everyStepIsLogged}</span>
                      <svg className="cb5" width="42" height="42" viewBox="0 0 24 24">
                        <rect x="2" y="2" width="20" height="20" rx="5" />
                        <path pathLength="1" d="M7 12.500l3.500 3.500L17.500 8.500" />
                      </svg>
                    </div>
                    <div className="ow">
                      <b />
                      <span>{t.owner}</span>
                      <strong>{t.intakeTeam}</strong>
                    </div>
                  </div>
                </div>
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
                        <path d="M12 3l8 3v6c0 5-3.500 7.800-8 9.500C7.500 19.800 4 17 4 12V6Z" />
                      </svg>
                    </span>
                    <Ring size={50} />
                  </div>
                  <b>{t.theAgreement}</b>
                  <div className="sw">
                    <span>{t.ready}</span>
                    <span>{t.writingItDown}</span>
                    <span>{t.onPaper}</span>
                  </div>
                </div>
              </div>
              <div className="sl5">
                <div className="pn p3">
                  <div className="ph5">
                    <strong>{t.inTheLab}</strong>
                    <span>{t.example}</span>
                  </div>
                  <div className="pb5">
                    <div className="lb5">
                      <svg viewBox="0 0 200 250">
                        <defs>
                          <clipPath id="fl5">
                            <path d="M78 14v80L18 214q-10 24 16 24h132q26 0 16-24L122 94V14Z" />
                          </clipPath>
                        </defs>
                        <g clipPath="url(#fl5)">
                          <rect className="lq" x="0" y="110" width="200" height="140" fill="#cc0000" />
                          <circle className="b5" cx="72" cy="214" r="8" />
                          <circle className="b5" cx="106" cy="222" r="11" />
                          <circle className="b5" cx="136" cy="210" r="7" />
                        </g>
                        <path
                          d="M66 12h68M78 14v80L18 214q-10 24 16 24h132q26 0 16-24L122 94V14"
                          fill="none"
                          stroke="#1c1b18"
                          strokeWidth="7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <div>
                        <div className="rw bz ts" data-s="0">
                          <span>
                            <b>{t.canItBeDone}</b>
                            <em>{t.yes}</em>
                          </span>
                          <Ring size={38} />
                        </div>
                        <div className="rw bz ts" data-s="0">
                          <span>
                            <b>{t.isItSafe}</b>
                            <em>{t.yes}</em>
                          </span>
                          <Ring size={38} />
                        </div>
                        <div className="rw bz ts" data-s="0">
                          <span>
                            <b>{t.whoIsInControl}</b>
                            <em>{t.yourTeam}</em>
                          </span>
                          <Ring size={38} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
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
                        <path d="M14.500 6.500a4.500 4.500 0 0 1 6-1.500l-3 3 .5 2 2 .5 1.500-3a5 5 0 0 1-7 5L8 19a2.500 2.500 0 0 1-3.500-3.500L11 9" />
                      </svg>
                    </span>
                    <Ring size={50} />
                  </div>
                  <b>{t.ourOwnTeams}</b>
                  <div className="sw">
                    <span>{t.ready}</span>
                    <span>{t.testing}</span>
                    <span>{t.tested}</span>
                  </div>
                </div>
              </div>
              <div className="sl5">
                <div className="pn p4">
                  <div className="ph5">
                    <strong>{t.advice}</strong>
                    <span>{t.example}</span>
                  </div>
                  <div className="pb5">
                    <div className="ln5 bz" data-s="0">
                      <i style={{ '--w': '96%' }} />
                      <i style={{ '--w': '82%' }} />
                    </div>
                    <div className="ln5 bz" data-s="0">
                      <i style={{ '--w': '90%' }} />
                      <i style={{ '--w': '97%' }} />
                    </div>
                    <div className="ln5 bz" data-s="0">
                      <i style={{ '--w': '94%' }} />
                      <i style={{ '--w': '56%' }} />
                    </div>
                    <svg className="sg" viewBox="0 0 300 90">
                      <path
                        pathLength="1"
                        d="M12 62C40 10 62 8 58 42S34 84 48 56 92 26 98 46s-14 30 4 14 26-30 34-14-2 26 16 10 30-26 40-12 6 20 26 8 34-16 64-22"
                      />
                    </svg>
                    <div className="yes">{t.yes}</div>
                  </div>
                </div>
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
                        <path d="M6 3h8l5 5v13H6ZM14 3v5h5M9 13h7M9 17h5" />
                      </svg>
                    </span>
                    <Ring size={50} />
                  </div>
                  <b>{t.yourOrganisation}</b>
                  <div className="sw">
                    <span>{t.ready}</span>
                    <span>{t.reading}</span>
                    <span>{t.decides}</span>
                  </div>
                </div>
              </div>
              <div className="sl5">
                <div className="pn p5">
                  <div className="ph5">
                    <strong>{t.yourNewAgent}</strong>
                    <span>{t.example}</span>
                  </div>
                  <div className="pb5">
                    <div className="sp5">
                      <div className="bz" data-s="0">
                        <i />
                        <span>Sprint 1</span>
                      </div>
                      <div className="bz" data-s="0">
                        <i />
                        <span>Sprint 2</span>
                      </div>
                      <div className="bz" data-s="0">
                        <i />
                        <span>Sprint 3</span>
                      </div>
                    </div>
                    <div className="ap5">
                      <div className="q1">
                        <b />
                        <i />
                        <i />
                      </div>
                      <div className="q2">
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="q3">
                        <u />
                        <u />
                        <u />
                        <u />
                      </div>
                    </div>
                    <div className="lv5">{t.live}</div>
                  </div>
                </div>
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
                  <b>{t.yourPeople}</b>
                  <div className="sw">
                    <span>{t.ready}</span>
                    <span>{t.tryingItOut}</span>
                    <span>{t.upAndRunning}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <ol className="st5">
            <li>
              <button type="button" aria-current="step">
                <span className="n5">1</span>
                <b>{t.organise}</b>
                <svg
                  width="30"
                  height="20"
                  viewBox="0 0 30 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.600"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 10h25M19 2l8 8-8 8" />
                </svg>
                <span className="x5">
                  <span>{t.whatDoYouWantTo}</span>
                </span>
              </button>
            </li>
            <li>
              <button type="button">
                <span className="n5">2</span>
                <b>{t.operations}</b>
                <svg
                  width="30"
                  height="20"
                  viewBox="0 0 30 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.600"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 10h25M19 2l8 8-8 8" />
                </svg>
                <span className="x5">
                  <span>{t.whatRequirementsMustTheSolution}</span>
                </span>
              </button>
            </li>
            <li>
              <button type="button">
                <span className="n5">3</span>
                <b>{t.research}</b>
                <svg
                  width="30"
                  height="20"
                  viewBox="0 0 30 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.600"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 10h25M19 2l8 8-8 8" />
                </svg>
                <span className="x5">
                  <span>{t.ourOwnTeamsTestIt}</span>
                </span>
              </button>
            </li>
            <li>
              <button type="button">
                <span className="n5">4</span>
                <b>{t.adviceAndCheck}</b>
                <svg
                  width="30"
                  height="20"
                  viewBox="0 0 30 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.600"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 10h25M19 2l8 8-8 8" />
                </svg>
                <span className="x5">
                  <span>{t.youGetWrittenAdviceYour}</span>
                </span>
              </button>
            </li>
            <li>
              <button type="button">
                <span className="n5">5</span>
                <b>{t.buildAndAdopt}</b>
                <svg
                  width="30"
                  height="20"
                  viewBox="0 0 30 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.600"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 10h25M19 2l8 8-8 8" />
                </svg>
                <span className="x5">
                  <span>{t.weBuildInShortSprints}</span>
                </span>
              </button>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
