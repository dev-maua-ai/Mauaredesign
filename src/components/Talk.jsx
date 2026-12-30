import { useI18n } from '../i18n.jsx';

export default function Talk() {
  const {
    t: { talk: t },
    href,
  } = useI18n();

  return (
    <section id="talk" className="dark" aria-labelledby="tkh">
      <div className="tk3">
        <div>
          <h2 id="tkh">{t.whereDoesYourTeamGet}</h2>
        </div>
        <img
          src="/img/charlie-sketch.webp"
          alt={t.drawingOfCharlieDuranFounder}
          width="850"
          height="960"
          loading="lazy"
        />
        <div>
          <p>{t.n20MinutesAndWellKnow}</p>
          <p className="w3">
            <strong>Charlie Duran</strong>
            <span>{t.founderOfMaua}</span>
          </p>
          <div className="b3">
            <a href="#plan">{t.pickATimeWithCharlie}</a>
            <a href={href('contact')}>{t.orSendAMessage}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
