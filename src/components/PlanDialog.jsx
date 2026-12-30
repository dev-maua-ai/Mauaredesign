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
        <h2 id="plh" aria-live="polite">
          {t.pickATimeWithCharlie}
        </h2>
        <div className="pl-h">
          <div className="pl-q" role="status">
            <i aria-hidden="true" />
            <p className="ld">{t.loadingHisCalendar}</p>
            <p className="no">{t.theCalendarDoesNotLoad}</p>
            <a
              className="pl-k no"
              href="https://meetings-eu1.hubspot.com/charlie64"
              target="_blank"
              rel="noopener"
            >
              {t.openHisLiveCalendar}
            </a>
          </div>
          <div className="pl-fr" />
          <div id="plp" hidden>
            <div className="pp" data-s="1">
              <div className="pp1 p1">
                <b>{t.meetWithCharlieDuran}</b>
                <div className="ppm">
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
                  <strong aria-live="polite" />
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
                <div className="ppw" aria-hidden="true" />
                <div className="ppg" />
              </div>
              <div className="pp2 p1">
                <h3>{t.howLongDoYouNeed}</h3>
                <div className="ppd">{t.n20Minutes}</div>
                <h3>{t.whatTimeWorksBest}</h3>
                <p>
                  <span>{t.showingTimesFor}</span> <b className="day" />
                </p>
                <p>{t.amsterdamTime}</p>
                <div className="pps" />
              </div>
              <form className="ppf p2">
                <h3>{t.yourInformation}</h3>
                <div className="w">
                  <b className="when" />
                  <button type="button" data-b="">
                    {t.edit}
                  </button>
                </div>
                <label>
                  {t.firstName}
                  <input autoComplete="given-name" required />
                </label>
                <label>
                  {t.lastName}
                  <input autoComplete="family-name" required />
                </label>
                <label>
                  {t.yourEmailAddress}
                  <input type="email" autoComplete="email" required />
                </label>
                <div className="ppb">
                  <button type="button" data-b="">
                    {t.back}
                  </button>
                  <button className="pl-k">{t.confirm}</button>
                </div>
              </form>
              <div className="ppk p3" tabIndex="-1">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="12" fill="#cc0000" />
                  <path
                    d="M6.500 12.500l3.600 3.600L17.500 8.500"
                    fill="none"
                    stroke="#fffdf9"
                    strokeWidth="2.400"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <b className="when" />
                <p>{t.thisIsAPrototypeNothing}</p>
              </div>
            </div>
          </div>
          <p className="pl-y">
            <span>{t.weUseYourDetailsOnly}</span>{' '}
            <a href="https://maua.ai/privacy" target="_blank" rel="noopener">
              {t.readOurPrivacyStatement}
            </a>
            <br />
            <a href="https://meetings-eu1.hubspot.com/charlie64" target="_blank" rel="noopener">
              {t.notLoadingOpenTheCalendar}
            </a>
          </p>
        </div>
      </div>
    </dialog>
  );
}
