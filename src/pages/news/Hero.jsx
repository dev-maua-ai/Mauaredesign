import { useEffect } from 'react';
import Header from '../../components/Header.jsx';
import { useI18n } from '../../i18n.jsx';
import mosaic from '../../effects/mosaic.js';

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
        <h1>
          <em className="hl">News</em>room
        </h1>
        <p className="sub">{t.whereOurInternationalTeamWorks}</p>
      </div>
    </section>
  );
}
