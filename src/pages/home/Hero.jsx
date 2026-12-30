import Header from '../../components/Header.jsx';
import { useEffect } from 'react';
import { useI18n } from '../../i18n.jsx';
import homeHero from '../../effects/homeHero.js';

import { heroSteps } from '../../data/heroSteps.js';
import { StepBeams, StepCards, StepRows } from './HeroSteps.jsx';

export default function Hero() {
  const {
    t: { hero: t, heroText: copy },
  } = useI18n();
  const steps = heroSteps(copy);
  useEffect(() => homeHero(copy), [copy]);
  return (
    <section id="top" className="dark">
      <canvas id="mos" aria-hidden="true" />
      <Header />
      <div className="duo">
        <div>
          <h1 aria-label={t.wePutAiToWork}>
            <span aria-hidden="true">
              <i>{t.wePutAi}</i>
            </span>
            <span aria-hidden="true">
              <i>{t.toWorkInYourApps}</i>
            </span>
          </h1>
          <p className="sub">{t.weBuildItTrainYour}</p>
          <div className="cta">
            <a className="btn" href="#plan">
              {t.scheduleACall}
            </a>
          </div>
        </div>
        <div id="cell">
          <div id="box">
            <div id="stage" role="img" aria-label={t.exampleAnAiAssistantOn}>
              <div id="phone" aria-hidden="true">
                <div id="ui">
                  <div className="r" style={{ padding: '20px 34px 0', fontWeight: '700', fontSize: '16px' }}>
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
                  <div className="r" style={{ padding: '16px 20px 12px' }}>
                    <svg width="26" height="26">
                      <path d="M4 9h18M4 17h12" stroke="#1c1b18" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                    <div style={{ textAlign: 'center', lineHeight: '1.25' }}>
                      <strong>{t.yourAi}</strong>
                      <div id="st" data-s="0">
                        <div className="sw">
                          <span>{t.ready}</span>
                          <span>{t.openingToolwire}</span>
                          <span>{t.usingToolwire}</span>
                        </div>
                      </div>
                    </div>
                    <svg width="26" height="26">
                      <path
                        d="M21 14v5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h5M11 15l1-3.6L20.4 3a1.8 1.8 0 0 1 2.600 2.600L14.600 14z"
                        fill="none"
                        stroke="#1c1b18"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div id="chat">
                    <div id="hi">{t.whatAreWeWorkingOn}</div>
                    <div className="it">
                      <div>
                        <div className="b">{t.prepareMyMeetingWithThe}</div>
                      </div>
                    </div>
                    <div className="it">
                      <div>
                        <div style={{ padding: '16px 0 6px' }}>{t.illPutItTogetherFor}</div>
                      </div>
                    </div>
                    <div id="rows">
                      <StepRows steps={steps} copy={copy} />
                    </div>
                    <div className="it">
                      <div>
                        <div
                          style={{
                            marginTop: '12px',
                            background: '#fffdf9',
                            border: '1px solid #d6cfc0',
                            borderRadius: '18px',
                            padding: '14px 17px',
                          }}
                        >
                          <strong style={{ fontSize: '19px' }}>{t.yourBriefingIsReady}</strong>
                          <div style={{ marginTop: '5px', fontSize: '17px' }}>{t.theyWantToKnowWhere}</div>
                        </div>
                      </div>
                    </div>
                    <div className="it">
                      <div>
                        <div style={{ paddingTop: '13px' }}>{t.shallIDraftAnAgenda}</div>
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
                  <div className="glare" />
                </div>
                <img id="hand" src="/img/hand.webp" alt="" />
                <canvas id="gl" />
              </div>
              <svg id="beam" viewBox="0 0 1024 1536" aria-hidden="true">
<StepBeams steps={steps} />
</svg>
              <div id="cards" aria-hidden="true">
<StepCards steps={steps} />
</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
