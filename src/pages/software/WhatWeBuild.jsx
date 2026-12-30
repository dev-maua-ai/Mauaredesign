import { useI18n } from '../../i18n.jsx';

export default function WhatWeBuild() {
  const {
    t: { whatWeBuild: t },
  } = useI18n();

  return (
    <section className="s1">
      <div>
        <h2>{t.whatWeBuild}</h2>
        <ul className="wt">
          <li id="compliance">
            <i>
              <svg
                width="46"
                height="46"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fffdf9"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3l8 3v6c0 5-3.500 7.800-8 9.500C7.500 19.800 4 17 4 12V6Z" />
              </svg>
            </i>
            <h3>{t.compliance}</h3>
            <p>{t.firstTheBasicsWhereYour}</p>
          </li>
          <li id="ai">
            <i>
              <svg
                width="46"
                height="46"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fffdf9"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3c.9 5.200 3.800 8.100 9 9-5.200.9-8.100 3.800-9 9-.9-5.200-3.800-8.100-9-9 5.200-.9 8.100-3.800 9-9Z" />
              </svg>
            </i>
            <h3>{t.aiAgents}</h3>
            <p>{t.agentsReadRequestsPrepareIntakes}</p>
          </li>
          <li id="ai-native-apps">
            <i>
              <svg
                width="46"
                height="46"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fffdf9"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 2.500h10a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2Z" />
                <path d="M12 7c.5 2.700 1.800 4 4.500 4.500-2.700.5-4 1.800-4.500 4.500-.5-2.700-1.800-4-4.500-4.500C10.200 11 11.500 9.700 12 7Z" />
              </svg>
            </i>
            <h3>{t.aiNativeApps}</h3>
            <p>{t.appsWithAiInsideFrom}</p>
          </li>
          <li id="apps">
            <i>
              <svg
                width="46"
                height="46"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fffdf9"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 3h8l5 5v13H6ZM14 3v5h5M9 13h7M9 17h5" />
              </svg>
            </i>
            <h3>{t.apps}</h3>
            <p>{t.appsForTheAppStore}</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
