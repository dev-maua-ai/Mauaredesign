import { Fragment } from 'react';
import { useEffect } from 'react';
import { useI18n } from '../../i18n.jsx';
import clientBelt from '../../effects/clientBelt.js';

export default function Clients() {
  const {
    t: { clients: t },
  } = useI18n();
  useEffect(() => clientBelt(), []);
  return (
    <section id="work" aria-labelledby="workh">
      <h2 id="workh">{t.theyAlreadyMadeTheCall}</h2>
      <div className="belt">
        <ul>
          {Array.from({ length: 4 }, (_, copy) => (
            <Fragment key={copy}>
              <li aria-hidden={copy > 0 || undefined}>
                <span className="hz">
                  <small>Clinique Médicale</small>Hortensia
                </span>
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <img
                  src="/img/client-bloom.png"
                  alt={copy ? '' : 'Bloom Psychologie'}
                  style={{ width: '132px' }}
                />
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <img
                  src="/img/client-helden.png"
                  alt={copy ? '' : 'Helden Inc.'}
                  style={{ width: '206px' }}
                />
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <img src="/img/client-cce.svg" alt={copy ? '' : 'CCE'} style={{ width: '78px' }} />
              </li>
              <li aria-hidden={copy > 0 || undefined} className="g">
                <img src="/img/client-ozj.png" alt={copy ? '' : 'OZJ'} style={{ width: '104px' }} />
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <img src="/img/client-makutano.png" alt={copy ? '' : 'Makutano'} style={{ width: '214px' }} />
              </li>
              <li aria-hidden={copy > 0 || undefined}>
                <img src="/img/client-nobi.png" alt={copy ? '' : 'Nobi'} style={{ width: '164px' }} />
              </li>
            </Fragment>
          ))}
        </ul>
      </div>
    </section>
  );
}
