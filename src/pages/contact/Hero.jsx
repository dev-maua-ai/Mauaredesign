import Header from '../../components/Header.jsx';
import Ring from '../../components/Ring.jsx';
import { useEffect } from 'react';
import { useI18n } from '../../i18n.jsx';
import contactScene from '../../effects/contactScene.js';

export default function Hero() {
  const {
    t: { hero: t },
  } = useI18n();
  useEffect(() => contactScene(), []);
  return (
    <section id="top" className="dark">
      <i id="mos" className="png" />
      <Header />
      <div className="duo">
        <div>
          <h1 aria-label={t.aHumanAnswers}>
            <span aria-hidden="true">
              <i>{t.aHuman}</i>
            </span>
            <span aria-hidden="true">
              <i>{t.answers}</i>
            </span>
          </h1>
          <p className="sub">{t.aPersonReadsEveryMessage}</p>
          <div className="cta">
            <a className="btn" href="https://maua.ai/plan">
              {t.planA20MinuteCall}
            </a>
          </div>
        </div>
        <div id="cell" className="c4wrap">
          <div className="sc c4" role="img" aria-label={t.drawnScenesAWomanSends}>
            <div aria-hidden="true">
              <div className="gl4" />
              <div className="v v0">
                <img src="/img/hi-chat.webp" alt="" width="1000" height="1000" />
                <div className="tp t0">
                  <div className="th">
                    <img src="/img/maua-favicon.png" alt="" width="46" height="46" />
                    <b>Maua</b>
                  </div>
                  <p className="mo">{t.canYouFixOurForm}</p>
                  <p className="mi ty">
                    <span className="dts">
                      <u />
                      <u />
                      <u />
                    </span>
                    <span>{t.gotItIAmOn}</span>
                  </p>
                  <p className="mo">{t.thatWasQuick}</p>
                </div>
              </div>
              <div className="v v1">
                <div className="bx4">
                  <img src="/img/hi-box.webp" alt="" width="750" height="1004" />
                  <b>{t.email}</b>
                </div>
                <div className="sl4">
                  <span>
                    <img src="/img/hi-letter.webp" alt="" width="378" height="252" />
                    <i>@</i>
                  </span>
                  <span>
                    <img src="/img/hi-letter.webp" alt="" width="378" height="252" />
                    <i>@</i>
                  </span>
                  <span>
                    <img src="/img/hi-letter.webp" alt="" width="378" height="252" />
                    <i>@</i>
                  </span>
                </div>
                <div className="tp t1">{t.thanksIAmReadingIt}</div>
              </div>
              <div className="v v2">
                <img className="ha" src="/img/hi-hand-a.webp" alt="" width="240" height="330" />
                <img className="hb" src="/img/hi-hand-b.webp" alt="" width="270" height="365" />
                <img className="tw" src="/img/hi-two.webp" alt="" width="1536" height="1024" />
                <div className="tp t2">{t.hi}</div>
                <div className="tp t3">{t.hello}</div>
              </div>
              <div className="card k0" data-s="0">
                <span className="tile own">
                  <svg width="40" height="40" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#fffdf9"
                      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
                    />
                  </svg>
                </span>
                <b>WhatsApp</b>
                <Ring size={46} />
              </div>
              <div className="card k1" data-s="0">
                <span className="tile own">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fffdf9"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 5.500h18v13H3ZM3.500 6l8.500 7 8.500-7" />
                  </svg>
                </span>
                <b>{t.email}</b>
                <Ring size={46} />
              </div>
              <div className="card k2" data-s="0">
                <span className="tile own">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fffdf9"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6.500 3h3l1.700 4.600-2.200 1.700a12 12 0 0 0 5.700 5.700l1.700-2.200L21 14.500v3a3 3 0 0 1-3.300 3A16.500 16.500 0 0 1 3.500 6.300 3 3 0 0 1 6.500 3Z" />
                  </svg>
                </span>
                <b>{t.call}</b>
                <Ring size={46} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
