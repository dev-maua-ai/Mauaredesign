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
            <li>{t.softwareDataAndConfigurationYours}</li>
            <li>{t.yourDataNeverLeavesThe}</li>
            <li>{t.weBuildInALab}</li>
            <li>{t.aNamedPersonAnswersFor}</li>
          </ul>
          <p>{t.doYouPayForA}</p>
        </div>
      </div>
    </section>
  );
}
