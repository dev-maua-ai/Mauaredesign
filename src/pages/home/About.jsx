import { useEffect } from 'react';
import { useI18n } from '../../i18n.jsx';
import globe from '../../effects/globe.js';

// Shown four times in a row, so the belt can loop; the copies are hidden from screen readers
const WORKED_FOR = [
  ['UMC Utrecht', '/img/via-umc.webp', 186],
  ['RVKO', '/img/via-rvko.webp', 158],
  ['De Rijnhoven', '/img/via-rijnhoven.webp', 166],
  ['Stip Theaterproducties'],
  ['Club Guy & Roni', '/img/via-guyroni.webp', 172],
];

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
              Haarlem
            </span>
            <span data-pin="" aria-hidden="true">
              Solo
            </span>
            <span data-pin="" aria-hidden="true">
              Malang
            </span>
            <span data-pin="" aria-hidden="true">
              Bali
            </span>
            <span data-pin="" aria-hidden="true">
              Kinshasa
            </span>
          </div>
        </div>
        <div className="via">
          <h4>{t.viaHeldenIncOurTeam}</h4>
          <div className="vb">
            <ul>
              {Array.from({ length: 4 }, (_, copy) =>
                WORKED_FOR.map(([name, src, width]) => (
                  <li
                    key={name + copy}
                    className={[!src && 'st', copy && 'cp'].filter(Boolean).join(' ') || undefined}
                    aria-hidden={copy > 0 || undefined}
                  >
                    {src ? (
                      <img src={src} alt={copy ? '' : name} width={width} loading="lazy" />
                    ) : (
                      <>
                        Stip
                        <br />
                        Theaterproducties
                      </>
                    )}
                  </li>
                )),
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
