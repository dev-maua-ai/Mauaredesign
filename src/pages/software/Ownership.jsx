import { useI18n } from '../../i18n.jsx';

export default function Ownership() {
  const {
    t: { ownership: t },
  } = useI18n();

  return (
    <section className="s1">
      <div className="yr">
        <img src="/img/svc-keys.webp" alt={t.onePersonHandsASet} width="1200" height="1000" loading="lazy" />
        <div>
          <h2>{t.whatWeBuildIsYours}</h2>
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
                <circle cx="7.500" cy="15.500" r="4.500" />
                <path d="M10.800 12.200L20 3M16 7l3.500 3.500" />
              </svg>
              <span>{t.whatWeBuildSpecificallyFor}</span>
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
                <path d="M4 4h16v7H4ZM4 13h16v7H4ZM8 7.500h.01M8 16.500h.01M12 7.500h4M12 16.500h4" />
              </svg>
              <span>{t.yourDataIsStoredIn}</span>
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
                <path d="M9 3h6M10 3v6.500L4.800 18.500A1.700 1.700 0 0 0 6.300 21h11.400a1.700 1.700 0 0 0 1.500-2.500L14 9.500V3M7.500 15h9" />
              </svg>
              <span>{t.weBuildInALab}</span>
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
                <circle cx="10" cy="8" r="4" />
                <path d="M3 20.500c0-4 3-6.500 7-6.500 1.600 0 3 .4 4.200 1.100M15 19l2.200 2.200L21.500 16.500" />
              </svg>
              <span>{t.aNamedPersonAnswersFor}</span>
            </li>
          </ul>
          <p>{t.doYouPayForA}</p>
        </div>
      </div>
    </section>
  );
}
