import { useI18n } from '../../i18n.jsx';

export default function WhatYouGet() {
  const {
    t: { whatYouGet: t },
  } = useI18n();

  return (
    <section className="s1">
      <div className="yr">
        <img
          src="/img/news-sofa.webp"
          alt={t.aColleagueChecksSomethingOn}
          width="1200"
          height="1000"
          loading="lazy"
        />
        <div>
          <h2>{t.oneMonthlyPrice}</h2>
          <ul>
            <li>{t.hostingAndSecurityUpdates}</li>
            <li>{t.supportUnderAnSlaThat}</li>
            <li>{t.oneNewAgentEveryMonth}</li>
            <li>{t.adviceOnLinksBetweenSystems}</li>
          </ul>
          <p>{t.ifYouWantToBuild}</p>
        </div>
      </div>
    </section>
  );
}
