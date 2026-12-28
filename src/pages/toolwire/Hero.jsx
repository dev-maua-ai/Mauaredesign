import Header from '../../components/Header.jsx';
import BrandIcon from '../../components/BrandIcon.jsx';
import { useI18n } from '../../i18n.jsx';

export default function Hero() {
  const {
    t: { hero: t },
  } = useI18n();

  return (
    <section id="top" className="dark">
      <canvas id="mos" className="png" aria-hidden="true" />
      <Header />
      <div className="duo">
        <div>
          <h1 aria-label={t.oneWireFromYourAi}>
            <span aria-hidden="true">
              <i>
                <em className="hl">{t.oneWire}</em>
              </i>
            </span>
            <span aria-hidden="true">
              <i>{t.fromYourAiToYour}</i>
            </span>
          </h1>
          <p className="sub">{t.toolwirePlugsClaudeOrChatgpt}</p>
          <div className="acts">
            <div className="cta">
              <a className="btn" href="https://toolwire.maua.ai/signup">
                {t.useToolwireNow}
              </a>
            </div>
            <a className="more" href="#ask">
              {t.howItWorks}
            </a>
          </div>
        </div>
        <div id="cell">
          <div id="wire" role="img" aria-label={t.exampleARequestInClaude}>
            <svg className="cab" aria-hidden="true" />
            <div className="talk" aria-hidden="true">
              <div className="hd">
                <span>{t.yourAi}</span>
              </div>
              <div className="q" />
              <span className="r off" />
            </div>
            <div className="hub" />
            <span className="tile ap" data-a="hubspot" title="HubSpot">
              <BrandIcon name="hubspot" size={46} aria-hidden="true" />
            </span>
            <span className="tile ap" data-a="slack" title="Slack">
              <BrandIcon name="slack" size={46} aria-hidden="true" />
            </span>
            <span className="tile ap" data-a="notion" title="Notion">
              <BrandIcon name="notion" size={46} aria-hidden="true" />
            </span>
            <span className="tile ap" data-a="linear" title="Linear">
              <BrandIcon name="linear" size={46} aria-hidden="true" />
            </span>
            <span className="tile ap" data-a="stripe" title="Stripe">
              <BrandIcon name="stripe" size={46} aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
