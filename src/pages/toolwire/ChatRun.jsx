import BrandIcon from '../../components/BrandIcon.jsx';
import Ring from '../../components/Ring.jsx';
import { useI18n } from '../../i18n.jsx';

export default function ChatRun() {
  const {
    t: { chatRun: t },
  } = useI18n();

  return (
    <section id="chatrun" className="sec">
      <div className="in">
        <h2>{t.yourAiRunsItFrom}</h2>
        <p className="ld">{t.keepTheAssistantYouUse}</p>
        <div className="stagep" role="img" aria-label={t.exampleOnAPhoneOne}>
          <div className="pc c0" data-s="0">
            <div className="nt">
              <span className="ti">
                <BrandIcon name="notion" size={28} aria-hidden="true" />
              </span>
              <span>Notion</span>
              <Ring size={30} aria-hidden="true" />
            </div>
            <div className="sw">
              <span>{t.ready}</span>
              <span>{t.creatingTheClientPage}</span>
              <span>{t.clientPageCreated}</span>
            </div>
          </div>
          <div className="pc c1" data-s="0">
            <div className="nt">
              <span className="ti">
                <BrandIcon name="linear" size={28} aria-hidden="true" />
              </span>
              <span>Linear</span>
              <Ring size={30} aria-hidden="true" />
            </div>
            <div className="sw">
              <span>{t.ready}</span>
              <span>{t.addingTheFirstTask}</span>
              <span>{t.firstTaskAdded}</span>
            </div>
          </div>
          <div className="pc c2" data-s="0">
            <div className="nt">
              <span className="ti">
                <BrandIcon name="hubspot" size={28} aria-hidden="true" />
              </span>
              <span>HubSpot</span>
              <Ring size={30} aria-hidden="true" />
            </div>
            <div className="sw">
              <span>{t.ready}</span>
              <span>{t.updatingTheContact}</span>
              <span>{t.markedAsClient}</span>
            </div>
          </div>
          <div className="pc c3" data-s="0">
            <div className="nt">
              <span className="ti">
                <BrandIcon name="slack" size={28} aria-hidden="true" />
              </span>
              <span>Slack</span>
              <Ring size={30} aria-hidden="true" />
            </div>
            <div className="sw">
              <span>{t.ready}</span>
              <span>{t.tellingTheTeam}</span>
              <span>{t.postedInTeam}</span>
            </div>
          </div>
          <div className="phone" aria-hidden="true">
            <div className="scr">
              <span className="isl" />
              <div className="r" style={{ padding: '17px 34px 0', fontWeight: '700', fontSize: '16px' }}>
                <span>9:41</span>
                <svg width="27" height="13" viewBox="0 0 27 13">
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
              <div style={{ textAlign: 'center', lineHeight: '1.25', padding: '22px 20px 14px' }}>
                <strong>{t.assistant}</strong>
                <div id="st" data-s="0">
                  <div className="sw">
                    <span>{t.ready2}</span>
                    <span>{t.openingToolwire}</span>
                    <span>{t.usingToolwire}</span>
                  </div>
                </div>
              </div>
              <div id="chat">
                <div id="hi">{t.whatAreWeWorkingOn}</div>
                <div className="it">
                  <div>
                    <div className="b">{t.aNewClientSignedRun}</div>
                  </div>
                </div>
                <div className="it">
                  <div>
                    <div style={{ padding: '16px 0 6px' }}>{t.onIt}</div>
                  </div>
                </div>
                <div className="it">
                  <div>
                    <div className="row">
                      <img className="mk" src="/img/maua-favicon.png" alt="" width="32" height="32" />
                      <span className="sw">
                        <span />
                        <span>{t.usingMauaToolwire}</span>
                        <span>{t.usingMauaToolwire2}</span>
                      </span>
                      <Ring size={19} aria-hidden="true" />
                    </div>
                  </div>
                </div>
                <div className="it">
                  <div>
                    <div className="row">
                      <BrandIcon name="notion" size={21} aria-hidden="true" />
                      <span className="sw">
                        <span />
                        <span>{t.creatingTheClientPage}</span>
                        <span>{t.clientPageCreated}</span>
                      </span>
                      <Ring size={19} aria-hidden="true" />
                    </div>
                  </div>
                </div>
                <div className="it">
                  <div>
                    <div className="row">
                      <BrandIcon name="linear" size={21} aria-hidden="true" />
                      <span className="sw">
                        <span />
                        <span>{t.addingTheFirstTask}</span>
                        <span>{t.firstTaskAdded}</span>
                      </span>
                      <Ring size={19} aria-hidden="true" />
                    </div>
                  </div>
                </div>
                <div className="it">
                  <div>
                    <div className="row">
                      <BrandIcon name="hubspot" size={21} aria-hidden="true" />
                      <span className="sw">
                        <span />
                        <span>{t.updatingTheContact}</span>
                        <span>{t.markedAsClient}</span>
                      </span>
                      <Ring size={19} aria-hidden="true" />
                    </div>
                  </div>
                </div>
                <div className="it">
                  <div>
                    <div className="row">
                      <BrandIcon name="slack" size={21} aria-hidden="true" />
                      <span className="sw">
                        <span />
                        <span>{t.tellingTheTeam}</span>
                        <span>{t.postedInTeam}</span>
                      </span>
                      <Ring size={19} aria-hidden="true" />
                    </div>
                  </div>
                </div>
                <div className="it">
                  <div>
                    <div
                      style={{
                        marginTop: '14px',
                        background: '#fffdf9',
                        border: '1px solid #d6cfc0',
                        borderRadius: '18px',
                        padding: '14px 17px',
                      }}
                    >
                      <strong style={{ fontSize: '19px' }}>{t.theNewClientIsSet}</strong>
                      <div style={{ marginTop: '5px', fontSize: '17px' }}>{t.fourAppsUpdatedYouCan}</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="box">
                <div style={{ minHeight: '25px' }}>
                  <span id="typ" style={{ color: '#6b655a' }}>
                    {t.askAnything}
                  </span>
                  <span id="caret" />
                </div>
                <div className="r" style={{ marginTop: '10px' }}>
                  <svg width="26" height="26">
                    <path d="M13 5v16M5 13h16" stroke="#5f5a51" strokeWidth="2.1" strokeLinecap="round" />
                  </svg>
                  <span id="send">
                    <svg width="20" height="20">
                      <path
                        d="M10 16V4M4.800 9L10 3.800 15.200 9"
                        fill="none"
                        stroke="#fffdf9"
                        strokeWidth="2.300"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>
              <div className="gl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
