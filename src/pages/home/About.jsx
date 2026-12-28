import { useEffect } from 'react';
import { useI18n } from '../../i18n.jsx';
import globe from '../../effects/globe.js';

export default function About() {
  const {
    t: { about: t },
  } = useI18n();
  useEffect(() => globe(), []);
  return (
    <section id="research" className="dark">
      <div>
        <div className="ab">
          <div>
            <h2>{t.partOfDuranGroup}</h2>
            <p>{t.mauaIsTheSoftwareAnd}</p>
            <div className="nt5">
              <h3>{t.ubuntuIAmBecauseWe}</h3>
              <p>{t.ubuntuIsAnAfricanPhilosophy}</p>
            </div>
          </div>
          <div className="gb3" id="globe" role="img" aria-label={t.aTurningGlobeWithRed}>
            <img src="/img/globe-still.webp" alt="" loading="lazy" width="1100" height="1100" />
            <canvas />
            <span data-pin="" aria-hidden="true">
              {t.theNetherlands}
            </span>
            <span data-pin="" aria-hidden="true">
              Suriname
            </span>
            <span data-pin="" aria-hidden="true">
              {t.indonesia}
            </span>
            <span data-pin="" aria-hidden="true">
              {t.congo}
            </span>
          </div>
        </div>
        <div className="via">
          <h4>{t.viaHeldenIncOurTeam}</h4>
          <ul>
            <li>
              <img src="/img/via-umc.webp" alt="UMC Utrecht" width="186" loading="lazy" />
            </li>
            <li>
              <img src="/img/via-rvko.webp" alt="RVKO" width="158" loading="lazy" />
            </li>
            <li>
              <img src="/img/via-rijnhoven.webp" alt="De Rijnhoven" width="166" loading="lazy" />
            </li>
            <li className="st">
              Stip
              <br />
              Theaterproducties
            </li>
            <li>
              <img src="/img/via-guyroni.webp" alt={'Club Guy & Roni'} width="172" loading="lazy" />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
