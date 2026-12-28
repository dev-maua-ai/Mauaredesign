import Ring from '../../components/Ring.jsx';
import { useEffect } from 'react';
import { useI18n } from '../../i18n.jsx';
import publicSector from '../../effects/publicSector.js';

export default function PublicSector() {
  const {
    t: { publicSector: t, publicSectorText: copy },
  } = useI18n();
  useEffect(() => publicSector(copy), [copy]);
  return (
    <section id="public" aria-labelledby="pubh">
      <div id="build">
        <h2 id="pubh">{t.thePublicSectorAlreadyWorks}</h2>
        <p className="wi">{t.weBuildAiNativeApps}</p>
        <div className="wk">
          <div className="wl" role="tablist" aria-orientation="vertical" aria-label={t.clients}>
            <i className="gl now" role="presentation" />
            <button type="button" role="tab" id="wt0" aria-controls="wp0" aria-selected="true" tabIndex="0">
              <span className="k">{t.healthcareExpertise}</span>
              <span className="cb">
                <b>{t.cceAdvisesWhenCareFor}</b>
                <span>{t.anAppInTheApp}</span>
                <span className="cn">CCE</span>
              </span>
            </button>
            <button type="button" role="tab" id="wt1" aria-controls="wp1" aria-selected="false" tabIndex="-1">
              <span className="k">{t.publicSector}</span>
              <span className="cb">
                <b>{t.aPublicProgrammeRanIts}</b>
                <span>{t.workflowAutomationOnTheirOwn}</span>
                <span className="cn">OZJ</span>
              </span>
            </button>
            <button type="button" role="tab" id="wt2" aria-controls="wp2" aria-selected="false" tabIndex="-1">
              <span className="k">{t.healthcare}</span>
              <span className="cb">
                <b>{t.clientsOfAPsychologyPractice}</b>
                <span>{t.anAppStoreAppIn}</span>
                <span className="cn">Bloom Psychologie</span>
              </span>
            </button>
          </div>
          <div>
            <div className="wv">
              <div className="wp on" role="tabpanel" id="wp0" aria-label={t.exampleOfAScreenThat}>
                <div className="cv" aria-hidden="true">
                  <div className="fp">
                    <div className="fs">
                      <span className="fi" />
                      <div className="r ft">
                        <span>9:41</span>
                        <svg width="24" height="12" viewBox="0 0 27 13">
                          <rect
                            x=".75"
                            y=".75"
                            width="22"
                            height="11.5"
                            rx="3.4"
                            fill="none"
                            stroke="#1c1b18"
                            strokeWidth="1.5"
                          />
                          <rect x="3" y="3" width="15" height="7" rx="1.6" fill="#1c1b18" />
                          <rect x="24.4" y="4.2" width="2" height="4.6" rx="1" fill="#1c1b18" />
                        </svg>
                      </div>
                      <div className="fh">
                        <strong>{t.careAssistant}</strong>
                        <div className="fst" data-s="0">
                          <div className="sw">
                            <span>{t.ready}</span>
                            <span>{t.lookingItUp}</span>
                            <span>{t.answerReady}</span>
                          </div>
                        </div>
                      </div>
                      <div className="fc">
                        <div className="fhi">{t.howCanIHelp}</div>
                        <div className="it">
                          <div>
                            <div className="b">{t.careIsStuckWhatNow}</div>
                          </div>
                        </div>
                        <div className="it">
                          <div>
                            <div className="say">{t.letMeLookThatUp}</div>
                          </div>
                        </div>
                        <div className="it">
                          <div>
                            <div className="row" data-s="0">
                              <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#1c1b18"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M4 5h16v11H11l-4.500 4V16H4Z" />
                              </svg>
                              <span className="sw">
                                <span />
                                <span>{t.askingTheCceGpt}</span>
                                <span>{t.cceGptAsked}</span>
                              </span>
                              <Ring size={19} />
                            </div>
                          </div>
                        </div>
                        <div className="it">
                          <div>
                            <div className="row" data-s="0">
                              <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#1c1b18"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M12 6.500C10 5 7 4.500 3.500 4.800V18.500C7 18.200 10 18.700 12 20.200C14 18.700 17 18.200 20.500 18.500V4.800C17 4.500 14 5 12 6.500ZM12 6.500V20" />
                              </svg>
                              <span className="sw">
                                <span />
                                <span>{t.findingALesson}</span>
                                <span>{t.lessonFound}</span>
                              </span>
                              <Ring size={19} />
                            </div>
                          </div>
                        </div>
                        <div className="it">
                          <div>
                            <div className="res">
                              <strong>{t.startWithToday}</strong>
                              <span>{t.lookAtWhatChangedFirst}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="fb">
                        <span className="ty">{t.askAnything}</span>
                        <b className="car" />
                        <i className="sd">
                          <svg width="17" height="17" viewBox="0 0 20 20">
                            <path
                              d="M10 16V4M4.800 9L10 3.800 15.200 9"
                              fill="none"
                              stroke="#fffdf9"
                              strokeWidth="2.300"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </i>
                      </div>
                      <div className="fg" />
                    </div>
                  </div>
                  <div className="gc l1" data-s="0">
                    <div className="gh">
                      <span className="gt">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fffdf9"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M8 2.500h8a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2ZM11 18.500h2" />
                        </svg>
                      </span>
                      <Ring size={26} />
                    </div>
                    <small>{t.app}</small>
                    <b className="sw">
                      <span>{t.ready2}</span>
                      <span>{t.opened}</span>
                      <span>{t.inUse}</span>
                    </b>
                  </div>
                  <div className="gc r1" data-s="0">
                    <div className="gh">
                      <span className="gt">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fffdf9"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4 5h16v11H11l-4.500 4V16H4Z" />
                        </svg>
                      </span>
                      <Ring size={26} />
                    </div>
                    <small>{t.ownGpt}</small>
                    <b className="sw">
                      <span>{t.ready2}</span>
                      <span>{t.reading}</span>
                      <span>{t.answered}</span>
                    </b>
                  </div>
                  <div className="gc l2" data-s="0">
                    <div className="gh">
                      <span className="gt">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fffdf9"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 6.500C10 5 7 4.500 3.500 4.800V18.500C7 18.200 10 18.700 12 20.200C14 18.700 17 18.200 20.500 18.500V4.800C17 4.500 14 5 12 6.500ZM12 6.500V20" />
                        </svg>
                      </span>
                      <Ring size={26} />
                    </div>
                    <small>E-learning</small>
                    <b className="sw">
                      <span>{t.ready2}</span>
                      <span>{t.searching}</span>
                      <span>{t.lesson2}</span>
                    </b>
                  </div>
                </div>
              </div>
              <div className="wp" role="tabpanel" id="wp1" data-k="lap" aria-label={t.exampleOfALaptopScreen}>
                <div className="cv" aria-hidden="true">
                  <div className="lp">
                    <div className="ls">
                      <i className="cam" />
                      <div className="lt">
                        <strong>{t.requests}</strong>
                        <div className="fst" data-s="0">
                          <div className="sw">
                            <span>{t.ready}</span>
                            <span>{t.sorting}</span>
                            <span>{t.allSorted}</span>
                          </div>
                        </div>
                      </div>
                      <div className="lg">
                        <div className="fc">
                          <div className="fhi">{t.fourNewRequests}</div>
                          <div className="it">
                            <div>
                              <div className="row" data-s="0">
                                <svg
                                  width="20"
                                  height="20"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#1c1b18"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="M3 5.500H21V18.500H3ZM3.500 6L12 13L20.500 6" />
                                </svg>
                                <span className="sw">
                                  <span />
                                  <span>{t.readingTheMail}</span>
                                  <span>{t.questionSorted}</span>
                                </span>
                                <Ring size={19} />
                              </div>
                            </div>
                          </div>
                          <div className="it">
                            <div>
                              <div className="row" data-s="0">
                                <svg
                                  width="20"
                                  height="20"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#1c1b18"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="M3.500 4.500H20.500V19.500H3.500ZM3.500 9.500H20.500M3.500 14.500H20.500M9.500 4.500V19.500" />
                                </svg>
                                <span className="sw">
                                  <span />
                                  <span>{t.readingTheSheet}</span>
                                  <span>{t.planningUpdated}</span>
                                </span>
                                <Ring size={19} />
                              </div>
                            </div>
                          </div>
                          <div className="it">
                            <div>
                              <div className="row" data-s="0">
                                <svg
                                  width="20"
                                  height="20"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#1c1b18"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="M3 5.500H21V18.500H3ZM3.500 6L12 13L20.500 6" />
                                </svg>
                                <span className="sw">
                                  <span />
                                  <span>{t.readingTheMail}</span>
                                  <span>{t.reportFiled}</span>
                                </span>
                                <Ring size={19} />
                              </div>
                            </div>
                          </div>
                          <div className="it">
                            <div>
                              <div className="row" data-s="0">
                                <svg
                                  width="20"
                                  height="20"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="#1c1b18"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="M3.500 4.500H20.500V19.500H3.500ZM3.500 9.500H20.500M3.500 14.500H20.500M9.500 4.500V19.500" />
                                </svg>
                                <span className="sw">
                                  <span />
                                  <span>{t.readingTheSheet}</span>
                                  <span>{t.numbersAdded}</span>
                                </span>
                                <Ring size={19} />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="lr">
                          <div className="it">
                            <div>
                              <div className="res">
                                <strong>{t.oneNeedsYou}</strong>
                                <span>{t.shallISendTheReply}</span>
                                <em className="bt">
                                  <span className="sw">
                                    <span>{t.approve}</span>
                                    <span>{t.approve}</span>
                                    <span>{t.approved}</span>
                                  </span>
                                </em>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="fg" />
                    </div>
                    <div className="lb" />
                  </div>
                  <div className="gc l1" data-s="0">
                    <div className="gh">
                      <span className="gt">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fffdf9"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3 5.500H21V18.500H3ZM3.500 6L12 13L20.500 6" />
                        </svg>
                      </span>
                      <Ring size={26} />
                    </div>
                    <small>{t.mail}</small>
                    <b className="sw">
                      <span>{t.n2New}</span>
                      <span>{t.reading}</span>
                      <span>{t.empty}</span>
                    </b>
                  </div>
                  <div className="gc r1" data-s="0">
                    <div className="gh">
                      <span className="gt">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fffdf9"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3.500 4.500H20.500V19.500H3.500ZM3.500 9.500H20.500M3.500 14.500H20.500M9.500 4.500V19.500" />
                        </svg>
                      </span>
                      <Ring size={26} />
                    </div>
                    <small>{t.spreadsheets}</small>
                    <b className="sw">
                      <span>{t.n2Files}</span>
                      <span>{t.reading}</span>
                      <span>{t.upToDate}</span>
                    </b>
                  </div>
                  <div className="gc l2" data-s="0">
                    <div className="gh">
                      <span className="gt">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fffdf9"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4 4H20V10.500H4ZM4 13.500H20V20H4ZM7.500 7.300H7.600M7.500 16.800H7.600" />
                        </svg>
                      </span>
                      <Ring size={26} />
                    </div>
                    <small>{t.ownServer}</small>
                    <b className="sw">
                      <span>{t.ready2}</span>
                      <span>{t.storing}</span>
                      <span>{t.stored}</span>
                    </b>
                  </div>
                </div>
              </div>
              <div className="wp" role="tabpanel" id="wp2" aria-label={t.exampleOfAnIphoneApp}>
                <div className="cv" aria-hidden="true">
                  <div className="fp io">
                    <div className="fs">
                      <span className="fi" />
                      <div className="r ft">
                        <span>9:41</span>
                        <svg width="24" height="12" viewBox="0 0 27 13">
                          <rect
                            x=".75"
                            y=".75"
                            width="22"
                            height="11.5"
                            rx="3.4"
                            fill="none"
                            stroke="#1c1b18"
                            strokeWidth="1.5"
                          />
                          <rect x="3" y="3" width="15" height="7" rx="1.6" fill="#1c1b18" />
                          <rect x="24.4" y="4.2" width="2" height="4.6" rx="1" fill="#1c1b18" />
                        </svg>
                      </div>
                      <div className="fh">
                        <strong>{t.myTrajectory}</strong>
                        <div className="fst" data-s="0">
                          <div className="sw">
                            <span>{t.week3}</span>
                            <span>{t.saving}</span>
                            <span>{t.saved}</span>
                          </div>
                        </div>
                      </div>
                      <div className="fc">
                        <ol className="tr">
                          <li data-s="0">
                            <i>
                              <Ring size={19} />
                            </i>
                            {t.firstSession}
                          </li>
                          <li data-s="0">
                            <i>
                              <Ring size={19} />
                            </i>
                            {t.exerciseAtHome}
                          </li>
                          <li data-s="0">
                            <i>
                              <Ring size={19} />
                            </i>
                            {t.dailyCheckIn}
                          </li>
                          <li data-s="0">
                            <i>
                              <Ring size={19} />
                            </i>
                            {t.nextSession}
                          </li>
                        </ol>
                        <div className="it">
                          <div>
                            <div className="res">
                              <strong>{t.howWasToday}</strong>
                              <div className="ci">
                                <b />
                                <b />
                                <b />
                                <b className="p" />
                                <b />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="nv">
                        <b className="on">
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M6 19V8a3 3 0 0 1 6 0v8a3 3 0 0 0 6 0V5" />
                          </svg>
                        </b>
                        <b>
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M4 5h16v11H11l-4.500 4V16H4Z" />
                          </svg>
                        </b>
                        <b>
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M12 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.500 20.500c1-4 4-6 7.500-6s6.500 2 7.500 6" />
                          </svg>
                        </b>
                      </div>
                      <div className="hm" />
                      <div className="fg" />
                    </div>
                  </div>
                  <div className="gc l1" data-s="0">
                    <div className="gh">
                      <span className="gt">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fffdf9"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4 20L5 15.500L16.500 4L20 7.500L8.500 19ZM14 6.500L17.500 10" />
                        </svg>
                      </span>
                      <Ring size={26} />
                    </div>
                    <small>{t.exercise}</small>
                    <b className="sw">
                      <span>{t.toDo}</span>
                      <span>{t.doing}</span>
                      <span>{t.done}</span>
                    </b>
                  </div>
                  <div className="gc r1" data-s="0">
                    <div className="gh">
                      <span className="gt">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fffdf9"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 20C5 15.500 3.500 12 3.500 9A4.300 4.300 0 0 1 12 7.500A4.300 4.300 0 0 1 20.500 9C20.500 12 19 15.500 12 20Z" />
                        </svg>
                      </span>
                      <Ring size={26} />
                    </div>
                    <small>Check-in</small>
                    <b className="sw">
                      <span>{t.today}</span>
                      <span>{t.saving2}</span>
                      <span>{t.saved2}</span>
                    </b>
                  </div>
                  <div className="gc l2" data-s="0">
                    <div className="gh">
                      <span className="gt">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fffdf9"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4 5.500H20V20H4ZM4 10H20M8.500 3V7M15.500 3V7" />
                        </svg>
                      </span>
                      <Ring size={26} />
                    </div>
                    <small>{t.nextSession}</small>
                    <b className="sw">
                      <span>{t.thursday}</span>
                      <span>{t.planning}</span>
                      <span>{t.thursday}</span>
                    </b>
                  </div>
                </div>
              </div>
            </div>
            <p className="wn">{t.exampleScreensWhatWeBuild}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
