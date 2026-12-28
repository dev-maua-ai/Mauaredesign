import { useI18n } from '../../i18n.jsx';

export default function GetStarted() {
  const {
    t: { getStarted: t },
  } = useI18n();

  return (
    <section id="go" className="sec">
      <div className="in">
        <h2>{t.plugInYourFirstApp}</h2>
        <div className="cta">
          <a className="btn" href="https://toolwire.maua.ai/signup">
            {t.useToolwireNow}
          </a>
        </div>
        <p>{t.yourDataStaysOnServers}</p>
        <p>
          <a href="https://maua.ai/plan" style={{ textUnderlineOffset: '5px' }}>
            {t.ratherHaveUsSetIt}
          </a>
        </p>
      </div>
    </section>
  );
}
