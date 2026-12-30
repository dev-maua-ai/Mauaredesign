import BrandIcon from '../../components/BrandIcon.jsx';
import { useEffect } from 'react';
import { useI18n } from '../../i18n.jsx';
import toolwireSafe from '../../effects/toolwireSafe.js';

export default function Safe() {
  const {
    t: { safe: t },
  } = useI18n();
  useEffect(() => toolwireSafe(), []);
  return (
    <section id="safe" className="sec dark">
      <div className="in">
        <div className="sx">
          <div className="sy">
            <h2>{t.howSafeIsIt}</h2>
            <div className="sf">
              <div className="sl" role="list">
                <i className="sh" aria-hidden="true" />
                <div role="listitem">
                  <button type="button" aria-pressed="true">
                    <b>{t.youGetYourOwnPrivate}</b>
                    <span>{t.toolwireRunsOnAVps}</span>
                  </button>
                </div>
                <div role="listitem">
                  <button type="button" aria-pressed="false">
                    <b>{t.weCantSeeYourChats}</b>
                    <span>{t.theyStayInClaudeOr}</span>
                  </button>
                </div>
                <div role="listitem">
                  <button type="button" aria-pressed="false">
                    <b>{t.recordsAreDeletedAfter30}</b>
                    <span>{t.toolwireOnlyRecordsTheActions}</span>
                  </button>
                </div>
                <div role="listitem">
                  <button type="button" aria-pressed="false">
                    <b>{t.youChooseWhichAppsTo}</b>
                    <span>{t.yourAssistantNeverSeesYour}</span>
                  </button>
                </div>
                <div role="listitem">
                  <button type="button" aria-pressed="false">
                    <b>{t.toolwireActsWhenYouAsk}</b>
                    <span>{t.anAutomationOnlyRunsAfter}</span>
                  </button>
                </div>
              </div>
              <div className="st" aria-hidden="true">
                <div className="sv0" data-n="0">
                  <svg className="cx w" viewBox="0 0 620 430">
                    <path d="M172 214C192 232 202 198 222 214" />
                    <path d="M468 210C492 210 496 86 520 86M468 210H520M468 210C492 210 496 334 520 334" />
                  </svg>
                  <svg className="cx v" viewBox="0 0 380 462">
                    <path d="M190 80C178 92 202 100 190 112" />
                    <path d="M190 348C190 372 72 360 72 382M190 348V382M190 348C190 372 308 360 308 382" />
                  </svg>
                  <div className="bx sc1">
                    <b>{t.yourChat}</b>
                    <p />
                    <p />
                    <span className="tagx t1x">{t.weCantReadThis}</span>
                  </div>
                  <div className="bx sb">
                    <b>
                      <svg viewBox="0 0 24 24">
                        <path d="M4 4h16v7H4ZM4 13h16v7H4ZM8 7.500h.01M8 16.500h.01" />
                      </svg>
                      <span>{t.yourServer}</span>
                    </b>
                    <img src="/img/maua-favicon.png" alt="" width="66" height="66" />
                    <div className="sr">
                      <div>{t.mailSent1002}</div>
                      <div>{t.eventAdded1015}</div>
                      <div>{t.messagePosted1031}</div>
                    </div>
                    <div className="sa">
                      <span>{t.automation}</span>
                      <i className="sg" />
                    </div>
                    <span className="tagx t0x">{t.onlyForYourOrganisation}</span>
                    <span className="tagx t2x">{t.goneAfter30Days}</span>
                    <span className="tagx t4x">{t.turnedOnByMia}</span>
                  </div>
                  <div className="bx ax a1x">
                    <svg viewBox="0 0 24 24">
                      <path
                        fill="#ea4335"
                        d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"
                      />
                    </svg>
                    <i className="sg" />
                  </div>
                  <div className="bx ax a2x">
                    <svg viewBox="0 0 24 24">
                      <path
                        fill="#4285f4"
                        d="M18.316 5.684H24v12.632h-5.684V5.684zM5.684 24h12.632v-5.684H5.684V24zM18.316 5.684V0H1.895A1.894 1.894 0 0 0 0 1.895v16.421h5.684V5.684h12.632zm-7.207 6.25v-.065c.272-.144.5-.349.687-.617s.279-.595.279-.982c0-.379-.099-.72-.3-1.025a2.05 2.05 0 0 0-.832-.714 2.703 2.703 0 0 0-1.197-.257c-.6 0-1.094.156-1.481.467-.386.311-.65.671-.793 1.078l1.085.452c.086-.249.224-.461.413-.633.189-.172.445-.257.767-.257.33 0 .602.088.816.264a.86.86 0 0 1 .322.703c0 .33-.12.589-.36.778-.24.19-.535.284-.886.284h-.567v1.085h.633c.407 0 .748.109 1.02.327.272.218.407.499.407.843 0 .336-.129.614-.387.832s-.565.327-.924.327c-.351 0-.651-.103-.897-.311-.248-.208-.422-.502-.521-.881l-1.096.452c.178.616.505 1.082.977 1.401.472.319.984.478 1.538.477a2.84 2.84 0 0 0 1.293-.291c.382-.193.684-.458.902-.794.218-.336.327-.72.327-1.149 0-.429-.115-.797-.344-1.105a2.067 2.067 0 0 0-.881-.689zm2.093-1.931l.602.913L15 10.045v5.744h1.187V8.446h-.827l-2.158 1.557zM22.105 0h-3.289v5.184H24V1.895A1.894 1.894 0 0 0 22.105 0zm-3.289 23.5l4.684-4.684h-4.684V23.5zM0 22.105C0 23.152.848 24 1.895 24h3.289v-5.184H0v3.289z"
                      />
                    </svg>
                    <i className="sg" />
                  </div>
                  <div className="bx ax a3x">
                    <BrandIcon name="slack" />
                    <i className="sg" />
                  </div>
                  <span className="pw">{t.password}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="sn">
          <b>{t.weDontSellYourData}</b> <span>{t.claudeOrChatgptDoesSee}</span>
        </p>
      </div>
    </section>
  );
}
