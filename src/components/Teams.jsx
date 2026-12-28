import { useEffect } from 'react';
import { useI18n } from '../i18n.jsx';
import teamsTimeline from '../effects/teamsTimeline.js';

export default function Teams() {
  const {
    t: { teams: t },
  } = useI18n();
  useEffect(() => teamsTimeline(), []);
  return (
    <section id="teams">
      <div>
        <h2>{t.whatTheMauaTeamDoes}</h2>
        <ol className="tl">
          <li>
            <div className="tc7">
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <path d="M5 6h22a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H15l-7 6v-6H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
                <circle className="dt" cx="10" cy="14.500" r="2" />
                <circle className="dt" cx="16" cy="14.500" r="2" />
                <circle className="dt" cx="22" cy="14.500" r="2" />
              </svg>
            </div>
            <div>
              <b>{t.within4WorkingHours}</b>
              <p>{t.aPersonAnswersYourQuestion}</p>
            </div>
          </li>
          <li>
            <div className="tc7">
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="13" />
                <path d="M16 16l5 3" />
                <path className="hm" d="M16 16V7.500" />
              </svg>
            </div>
            <div>
              <b>{t.usuallyWithin24Hours}</b>
              <p>{t.smallJobsAreDoneBigger}</p>
            </div>
          </li>
          <li>
            <div className="tc7">
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <path d="M12 3h8M13.500 3v9L5 26a2 2 0 0 0 1.800 3h18.400A2 2 0 0 0 27 26l-8.500-14V3M9 20h14" />
                <circle className="bb" cx="13" cy="25" r="1.500" />
                <circle className="bb" cx="17" cy="24" r="1.800" />
                <circle className="bb" cx="20.500" cy="25.500" r="1.300" />
              </svg>
            </div>
            <div>
              <b>{t.everyMonth}</b>
              <p>{t.weDevelopOneNewAgent}</p>
            </div>
          </li>
          <li>
            <div className="tc7">
              <svg className="rg" viewBox="0 0 92 92" aria-hidden="true">
                <path d="M46 2.500A43.500 43.500 0 0 1 89.500 46M46 89.500A43.500 43.500 0 0 1 2.500 46" />
              </svg>
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <path d="M16 3l11 4v8c0 7-4.500 11.500-11 14C9.500 26.500 5 22 5 15V7Z" />
                <path className="ck" pathLength="1" d="M11 16l3.700 3.700L21.500 12.500" />
              </svg>
            </div>
            <div>
              <b>{t.allTheTime}</b>
              <p>{t.hostingSecurityUpdatesAndSupport}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
