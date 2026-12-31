import Header from '../../components/Header.jsx';
import { useEffect } from 'react';
import { useI18n } from '../../i18n.jsx';
import softwareScene from '../../effects/softwareScene.js';
import mosaic from '../../effects/mosaic.js';

export default function Hero() {
  const {
    t: { hero: t },
  } = useI18n();
  useEffect(() => softwareScene(), []);
  useEffect(() => mosaic(), []);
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
            <a className="btn" href="#plan">
              {t.scheduleACall}
            </a>
          </div>
        </div>
        <div id="cell" className="sw3wrap">
          <div className="sc sw3" role="group" aria-label={t.threeExamplesTasksLostIn}>
            <div aria-hidden="true">
              <div className="cs c0">
                <div className="cap">
                  <p className="pr">
                    <b>{t.theProblem}</b>
                    <span>{t.tasksGetLostInEmail}</span>
                  </p>
                  <p className="so">
                    <b>{t.theWebApp}</b>
                    <span>{t.itReadsThemAllAnd}</span>
                  </p>
                </div>
                <div className="wn">
                  <div className="src">
                    <svg viewBox="0 0 24 24">
                      <path d="M3 5.500h18v13H3ZM3.500 6l8.500 7 8.500-7" />
                    </svg>
                    <span>{t.email}</span>
                    <i>
                      <b>12</b>
                      <svg viewBox="0 0 24 24">
                        <path d="M5 12.5l4.700 4.700L19 7.500" />
                      </svg>
                    </i>
                  </div>
                  <div className="src">
                    <svg viewBox="0 0 24 24">
                      <path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3ZM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7" />
                    </svg>
                    <span>{t.meeting}</span>
                    <i>
                      <b>4</b>
                      <svg viewBox="0 0 24 24">
                        <path d="M5 12.5l4.700 4.700L19 7.500" />
                      </svg>
                    </i>
                  </div>
                  <div className="src">
                    <svg viewBox="0 0 24 24">
                      <path d="M3 4h13v9H8.500L5 16v-3H3ZM19 8.500h2v9h-2v3l-3.500-3H10v-1.500" />
                    </svg>
                    <span>{t.groupChat}</span>
                    <i>
                      <b>37</b>
                      <svg viewBox="0 0 24 24">
                        <path d="M5 12.5l4.700 4.700L19 7.500" />
                      </svg>
                    </i>
                  </div>
                </div>
                <div
                  className="nt3 ma"
                  style={{ left: '320px', top: '216px', width: '640px', '--r': '-2deg' }}
                >
                  {t.emailCanYouSendThe}
                </div>
                <div
                  className="nt3 pa"
                  style={{ left: '640px', top: '420px', width: '580px', '--r': '3deg' }}
                >
                  {t.meetingTranscriptSomeoneHasTo}
                </div>
                <div
                  className="nt3 ph"
                  style={{ left: '330px', top: '690px', width: '600px', '--r': '-3deg' }}
                >
                  {t.groupChatWhoBooksThe}
                </div>
                <div className="lap">
                  <div className="nbs">
                    <div className="brw">
                      <u />
                      <u />
                      <u />
                      <b>{t.teamBoard}</b>
                    </div>
                    <div className="apw a4">
                      <h4>{t.toDo}</h4>
                      <h4>{t.doing}</h4>
                      <h4>{t.done}</h4>
                      <div className="col">
                        <div className="tk" style={{ '--c': '#cc0000' }}>
                          <b>{t.sendTheQuote}</b>
                          <div className="as">
                            <em>M</em>
                            <span>Mia</span>
                            <span>{t.sales}</span>
                          </div>
                        </div>
                        <div className="tk" style={{ '--c': '#1c1b18' }}>
                          <b>{t.fixTheExportButton}</b>
                          <div className="as">
                            <em>S</em>
                            <span>Sam</span>
                            <span>Developer</span>
                          </div>
                        </div>
                        <div className="tk" style={{ '--c': '#8a6a2f' }}>
                          <b>{t.bookTheWorkshopRoom}</b>
                          <div className="as">
                            <em>A</em>
                            <span>Ana</span>
                            <span>{t.office}</span>
                          </div>
                        </div>
                      </div>
                      <div className="col">
                        <u />
                        <u />
                      </div>
                      <div className="col">
                        <u />
                      </div>
                    </div>
                  </div>
                  <div className="nbb" />
                </div>
              </div>
              <div className="cs c1">
                <div className="cap">
                  <p className="pr">
                    <b>{t.theProblem}</b>
                    <span>{t.aBrokenStreetLightIs}</span>
                  </p>
                  <p className="so">
                    <b>{t.theWebApp}</b>
                    <span>{t.theCitySeesWhoFixes}</span>
                  </p>
                </div>
                <div className="wn">
                  <div className="cal">
                    <b>{t.week}</b>
                    <strong>1</strong>
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12.5l4.700 4.700L19 7.500" />
                    </svg>
                  </div>
                </div>
                <div
                  className="nt3 xl"
                  style={{ left: '330px', top: '212px', width: '620px', '--r': '-2deg' }}
                >
                  <small>{t.streetReportsV7}</small>
                  <em>{t.thisFileIsDamaged}</em>
                </div>
                <div
                  className="nt3 ma"
                  style={{ left: '690px', top: '520px', width: '530px', '--r': '3deg' }}
                >
                  {t.newMailTheStreetLight}
                </div>
                <div
                  className="nt3 pa"
                  style={{ left: '350px', top: '620px', width: '330px', '--r': '-5deg' }}
                >
                  {t.whoIsFixingThis}
                </div>
                <div className="lap">
                  <div className="nbs">
                    <div className="brw">
                      <u />
                      <u />
                      <u />
                      <b>{t.streetReports}</b>
                    </div>
                    <div className="apw a2">
                      <h4>{t.new}</h4>
                      <h4>{t.assigned}</h4>
                      <h4>{t.fixed}</h4>
                      <div className="col">
                        <u />
                        <u />
                      </div>
                      <div className="col">
                        <u />
                      </div>
                      <div className="col">
                        <u />
                        <u />
                      </div>
                      <div className="mv">
                        <b>{t.streetLight}</b>
                        <span />
                      </div>
                      <div className="go2" data-s="0">
                        <div className="sw">
                          <span>{t.markAsFixed}</span>
                          <span />
                          <span>{t.fixed}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="nbb" />
                </div>
              </div>
              <div className="cs c2">
                <div className="cap">
                  <p className="pr">
                    <b>{t.theProblem}</b>
                    <span>{t.aCitizenAsksForInformation}</span>
                  </p>
                  <p className="so">
                    <b>{t.theWebApp}</b>
                    <span>{t.itFindsTheDocumentsAnd}</span>
                  </p>
                </div>
                <div className="wn">
                  <div className="fld" style={{ bottom: '20px', '--o': '0px', '--q': '0deg' }} />
                  <div className="fld" style={{ bottom: '86px', '--o': '10px', '--q': '1deg' }} />
                  <div className="fld" style={{ bottom: '152px', '--o': '-6px', '--q': '-1deg' }} />
                  <div className="fld" style={{ bottom: '218px', '--o': '12px', '--q': '2deg' }} />
                  <div className="fld" style={{ bottom: '284px', '--o': '-2px', '--q': '-2deg' }} />
                  <div className="fld" style={{ bottom: '350px', '--o': '14px', '--q': '1deg' }} />
                  <div className="fld" style={{ bottom: '416px', '--o': '-4px', '--q': '-3deg' }} />
                  <div className="fld" style={{ bottom: '482px', '--o': '10px', '--q': '3deg' }} />
                  <div className="fld" style={{ bottom: '548px', '--o': '0px', '--q': '-2deg' }} />
                  <div className="fok">
                    <svg width="90" height="90" viewBox="0 0 24 24">
                      <path d="M5 12.5l4.700 4.700L19 7.500" />
                    </svg>
                  </div>
                </div>
                <div
                  className="nt3 bx"
                  style={{ left: '320px', top: '216px', width: '560px', '--r': '-2deg' }}
                >
                  <small>{t.searchInMailboxes}</small>
                  <i>
                    <u>412</u>
                  </i>
                  <i>
                    <u>96</u>
                  </i>
                  <i>
                    <u>1204</u>
                  </i>
                  <i>
                    <u>57</u>
                  </i>
                </div>
                <div
                  className="nt3 st"
                  style={{ left: '900px', top: '270px', width: '325px', height: '300px', '--r': '6deg' }}
                >
                  {t.whichVersionIsTheLast}
                </div>
                <div
                  className="nt3 ma"
                  style={{ left: '560px', top: '640px', width: '560px', '--r': '-3deg' }}
                >
                  {t.newMailTheDeadlineWas}
                </div>
                <div className="lap">
                  <div className="nbs">
                    <div className="brw">
                      <u />
                      <u />
                      <u />
                      <b>{t.informationRequests}</b>
                    </div>
                    <div className="apw a3">
                      <div className="srch">
                        <svg
                          width="38"
                          height="38"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#1c1b18"
                          strokeWidth="2.600"
                          strokeLinecap="round"
                        >
                          <circle cx="10.500" cy="10.500" r="6.500" />
                          <path d="M15.500 15.500L21 21" />
                        </svg>
                        <span>{t.newBridge2025}</span>
                      </div>
                      <ul className="dl">
                        <li>
                          <svg
                            width="38"
                            height="38"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#cc0000"
                            strokeWidth="2.200"
                            strokeLinejoin="round"
                          >
                            <path d="M6 3h8l5 5v13H6ZM14 3v5h5M9 13h7M9 17h5" />
                          </svg>
                          <span>{t.buildingPlan}</span>
                        </li>
                        <li>
                          <svg
                            width="38"
                            height="38"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#cc0000"
                            strokeWidth="2.200"
                            strokeLinejoin="round"
                          >
                            <path d="M6 3h8l5 5v13H6ZM14 3v5h5M9 13h7M9 17h5" />
                          </svg>
                          <span>{t.letterToResidents}</span>
                        </li>
                        <li>
                          <svg
                            width="38"
                            height="38"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#cc0000"
                            strokeWidth="2.200"
                            strokeLinejoin="round"
                          >
                            <path d="M6 3h8l5 5v13H6ZM14 3v5h5M9 13h7M9 17h5" />
                          </svg>
                          <span>{t.reportOfTheMeeting}</span>
                        </li>
                      </ul>
                      <div className="dc">
                        <p>
                          <span>{t.letterFrom}</span> <mark>Anna de Wit</mark>
                          <br />
                          <span>{t.phone}</span> <mark>06 000 000</mark>
                          <br />
                          <span>{t.theBridgeOpensInMay}</span>
                        </p>
                        <div className="go2" data-s="0">
                          <div className="sw">
                            <span>{t.approve}</span>
                            <span />
                            <span>{t.approved}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="nbb" />
                </div>
              </div>
            </div>
            <div className="tps" role="group" aria-label={t.threeExamplesChooseOne}>
              <button type="button">{t.teamTasks}</button>
              <button type="button">{t.streetReports2}</button>
              <button type="button">{t.informationRequests}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
