import BrandIcon from '../../components/BrandIcon.jsx';
import { useEffect } from 'react';
import { useI18n } from '../../i18n.jsx';
import toolwireDemo from '../../effects/toolwireDemo.js';

export default function ToolwireDemo() {
  const {
    t: { toolwireDemo: t, toolwireDemoText: copy },
    href,
  } = useI18n();
  useEffect(() => toolwireDemo(copy), [copy]);
  return (
    <section id="toolwire" className="dark">
      <div>
        <div>
          <h2>Toolwire</h2>
          <h3>{t.oneWireFromYourAi}</h3>
          <p>{t.toolwirePlugsClaudeOrChatgpt}</p>
          <a className="tb" href={href('toolwire')}>
            {t.seeHowToolwireWorks}
          </a>
        </div>
        <div className="tv" role="img" aria-label={t.exampleARequestInClaude}>
          <div id="tw" aria-hidden="true">
            <svg />
            <div className="tk1">
              <b>{t.yourAi}</b>
              <div className="q1" />
              <span className="a1 off" />
            </div>
            <div className="hb1" />
            <i className="ta">
              <BrandIcon name="hubspot" size={undefined} />
            </i>
            <i className="ta">
              <BrandIcon name="slack" size={undefined} />
            </i>
            <i className="ta">
              <BrandIcon name="notion" size={undefined} />
            </i>
            <i className="ta">
              <BrandIcon name="linear" size={undefined} />
            </i>
            <i className="ta">
              <BrandIcon name="calendly" size={undefined} />
            </i>
          </div>
        </div>
      </div>
    </section>
  );
}
