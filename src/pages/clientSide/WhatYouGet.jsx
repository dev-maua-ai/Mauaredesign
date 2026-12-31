import { useI18n } from '../../i18n.jsx';

export default function WhatYouGet() {
  const {
    t: { whatYouGet: t },
  } = useI18n();

  return (
    <section className="s1">
      <div className="yr">
        <img
          src="/img/monthly-debugging.webp"
          alt={t.aColleagueChecksSomethingOn}
          width="1200"
          height="1000"
          loading="lazy"
        />
        <div>
          <h2>{t.oneMonthlyPrice}</h2>
          <ul>
            <li>
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#cc0000"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3l8 3v6c0 5-3.500 7.800-8 9.500C7.500 19.800 4 17 4 12V6Z" />
              </svg>
              <span>{t.hostingAndSecurityUpdates}</span>
            </li>
            <li>
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#cc0000"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 5h16v11h-9l-5 4v-4H4Z" />
              </svg>
              <span>{t.supportWithClearResponseTimes}</span>
            </li>
            <li>
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#cc0000"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3c.9 5.200 3.800 8.100 9 9-5.200.9-8.100 3.800-9 9-.9-5.200-3.800-8.100-9-9 5.200-.9 8.100-3.800 9-9Z" />
              </svg>
              <span>{t.oneNewAgentEveryMonth}</span>
            </li>
            <li>
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#cc0000"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 3h8l5 5v13H6ZM14 3v5h5M9 13h7M9 17h5" />
              </svg>
              <span>{t.adviceOnLinksBetweenSystems}</span>
            </li>
          </ul>
          <p>{t.ifYouWantToBuild}</p>
        </div>
      </div>
    </section>
  );
}
