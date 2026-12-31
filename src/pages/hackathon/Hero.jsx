import { useEffect } from 'react';
import Header from '../../components/Header.jsx';
import mosaic from '../../effects/mosaic.js';
import { useI18n } from '../../i18n.jsx';

export default function Hero() {
  const {
    t: { hero: t },
  } = useI18n();
  useEffect(() => mosaic(), []);

  return (
    <section id="top" className="dark">
      <i id="mos" className="png" />
      <Header />
      <div className="nh">
        <div className="hh">
          <div>
            <div className="lg">
              <img className="m" src="/img/logo-cream.png" alt="Maua" />
              <span className="pt">
                <img className="n" src="/img/client-nobi.png" alt="NOBI Learning" />
                <img className="d" src="/img/logo-deheus.png" alt="De Heus" />
              </span>
            </div>
            <h1>
              Maua <em className="hl">Hackathon</em>
            </h1>
            <p className="sub">{t.forWho}</p>
            <p className="hd">{t.intro}</p>
            <a className="hb" href="#reg">
              {t.register}
            </a>
          </div>
          <img src="/img/hk-hero.webp" alt={t.photo} width="1000" height="750" />
        </div>
      </div>
    </section>
  );
}
