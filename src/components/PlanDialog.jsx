import { useEffect } from 'react';
import { useI18n } from '../i18n.jsx';
import planDialog from '../effects/planDialog.js';

export default function PlanDialog() {
  const {
    t: { planDialog: t, planDialogText: copy },
  } = useI18n();
  useEffect(() => planDialog(copy), [copy]);
  return (
    <dialog id="plan" aria-labelledby="plh">
      <button type="button" className="pl-x" aria-label={t.close}>
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 4l12 12M16 4L4 16" />
        </svg>
      </button>
      <div className="pl-p">
        <img
          className="pl-j"
          src="/img/charlie-plan.webp"
          alt={t.charlieDuranFounderOfMaua}
          width="710"
          height="1043"
          loading="lazy"
        />
        <img className="pl-i" src="/img/charlie-face.webp" alt="" width="240" height="240" loading="lazy" />
        <div>
          <strong>Charlie Duran</strong>
          <span>{t.n20MinutesOnWhatHolds}</span>
        </div>
      </div>
      <div className="pl-r">
        <h2 id="plh">{t.pickATimeWithCharlie}</h2>
        <div className="pl-v">
          <div className="pl-a go1">
            <div className="pl-l">
              <div className="pl-m">
                <b aria-live="polite" />
                <div>
                  <button type="button" data-m="-1" aria-label={t.previousMonth}>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12.500 4l-6 6 6 6" />
                    </svg>
                  </button>
                  <button type="button" data-m="1" aria-label={t.nextMonth}>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M7.500 4l6 6-6 6" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="pl-w" aria-hidden="true" />
              <div className="pl-g" />
            </div>
            <div className="pl-t">
              <b>
                <button type="button" className="pl-b" data-b="cal" aria-label={t.back}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12.500 4l-6 6 6 6" />
                  </svg>
                </button>
                <span />
              </b>
              <small>{t.morning}</small>
              <div className="pl-s">
                <button type="button" data-t="09:00">
                  09:00
                </button>
                <button type="button" data-t="09:30">
                  09:30
                </button>
                <button type="button" data-t="10:00">
                  10:00
                </button>
                <button type="button" data-t="10:30">
                  10:30
                </button>
                <button type="button" data-t="11:00">
                  11:00
                </button>
                <button type="button" data-t="11:30">
                  11:30
                </button>
              </div>
              <small>{t.afternoon}</small>
              <div className="pl-s">
                <button type="button" data-t="13:00">
                  13:00
                </button>
                <button type="button" data-t="13:30">
                  13:30
                </button>
                <button type="button" data-t="14:00">
                  14:00
                </button>
                <button type="button" data-t="14:30">
                  14:30
                </button>
                <button type="button" data-t="15:00">
                  15:00
                </button>
                <button type="button" data-t="15:30">
                  15:30
                </button>
              </div>
            </div>
          </div>
          <form className="pl-f">
            <div className="pl-c">
              <button type="button" className="pl-b" data-b="time" aria-label={t.back}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12.500 4l-6 6 6 6" />
                </svg>
              </button>
              <div>
                <b />
                <small />
              </div>
            </div>
            <label>
              {t.yourName}
              <input name="n" autoComplete="name" required />
            </label>
            <label>
              {t.yourEmail}
              <span className="pl-n">{t.weSendTheDayAnd}</span>
              <input name="e" type="email" autoComplete="email" inputMode="email" required />
            </label>
            <label>
              {t.whereDoesYourTeamGet}
              <input name="q" />
            </label>
            <p className="pl-e" role="alert" />
            <button className="pl-k">{t.emailMeThisTime}</button>
          </form>
          <div className="pl-d" tabIndex="-1">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="12" />
              <path d="M6.500 12.500l3.600 3.600L17.500 8.500" />
            </svg>
            <h3>{t.yourMailIsReady}</h3>
            <p>{t.pressSendInYourMail}</p>
            <p>
              <strong className="pl-w2" />
            </p>
            <div className="pl-o">
              <a className="pl-k" target="_blank" rel="noopener">
                {t.addToGoogleCalendar}
              </a>
              <a>{t.openTheMailAgain}</a>
            </div>
          </div>
        </div>
        <p className="pl-z">{t.timesAreInAmsterdamOpen}</p>
      </div>
    </dialog>
  );
}
