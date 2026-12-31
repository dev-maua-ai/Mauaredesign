import { useEffect } from 'react';
import hackathonTimeline from '../../effects/hackathonTimeline.js';
import { useI18n } from '../../i18n.jsx';

// In the order of the texts in the locale files
const FACT_ICONS = [
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </>,
  <>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </>,
  <>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </>,
  <>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.3a6.5 6.5 0 0 1 3.5 5.7" />
  </>,
];
const BENEFIT_PHOTOS = ['hk-card-case', 'hk-card-client', 'news-papers', 'news-office'];
const STEP_DATES = [
  ['2026-12-30', '2027-01-10'],
  ['2027-01-11', '2027-01-29'],
  ['2027-02-01', '2027-02-01'],
  ['2027-02-01', '2027-02-03'],
  ['2027-02-04', '2027-02-04'],
  ['2027-02-18', '2027-02-18'],
];

export default function Day() {
  const {
    t: { day: t },
  } = useI18n();
  useEffect(() => hackathonTimeline(), []);

  return (
    <main className="hk">
      <div>
        <dl>
          {t.facts.map(({ label, value }, i) => (
            <div key={label}>
              <svg className="fi" viewBox="0 0 24 24" aria-hidden="true">
                {FACT_ICONS[i]}
              </svg>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <h3>{t.whatYouGet}</h3>
        <ul>
          {t.benefits.map(({ title, text }, i) => (
            <li key={title}>
              <img className="cimg" src={`/img/${BENEFIT_PHOTOS[i]}.webp`} alt="" loading="lazy" />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <h3>{t.timeline}</h3>
        <ol className="tl">
          {t.steps.map(({ month, days, text }, i) => (
            <li key={text} style={{ '--n': i }} data-from={STEP_DATES[i][0]} data-to={STEP_DATES[i][1]}>
              <i aria-hidden="true" />
              <b className="cal">
                <small>{month}</small>
                <strong>{days}</strong>
              </b>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
