import { useI18n } from '../../i18n.jsx';

export default function GetStarted() {
  const {
    t: { getStarted: t },
  } = useI18n();

  return (
    <section id="uni" className="sec">
      <div className="in">
        <h2>{t.whereDoWeStart}</h2>
        <p>{t.tellUsInTwentyMinutes}</p>
        <div className="cta">
          <a className="btn" href="https://maua.ai/plan">
            {t.planA20MinuteCall}
          </a>
        </div>
        <p className="stu">{t.studentOrFromAUniversity}</p>
      </div>
    </section>
  );
}
