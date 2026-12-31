import { useEffect } from 'react';
import Footer from '../../components/Footer.jsx';
import Header from '../../components/Header.jsx';
import PlanDialog from '../../components/PlanDialog.jsx';
import mosaic from '../../effects/mosaic.js';
import { useI18n } from '../../i18n.jsx';

const PHOTOS = {
  newsHackathon: { src: '/img/news-desk.webp', width: 840, height: 630 },
  newsStudentTest: { src: '/img/news-test.webp', width: 1300, height: 975 },
  newsSolo: { src: '/img/news-solo.webp', width: 840, height: 630 },
  newsFaculty: { src: '/img/news-faculty.webp', width: 840, height: 630 },
};

/** One news story. Which one follows from the address, see src/routes.js */
export default function ArticlePage() {
  const { t, page, href } = useI18n();
  const story = t.articles[page];
  useEffect(() => mosaic(), []);

  return (
    <>
      <section id="top" className="dark">
        <i id="mos" className="png" />
        <Header />
        <div className="nh">
          <h1>{story.title}</h1>
          <p className="sub">{story.date}</p>
        </div>
      </section>
      <main className="nw">
        <div className="art">
          <img {...PHOTOS[page]} alt={story.photo} />
          <p className="ld">{story.lead}</p>
          {story.text.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
          <a className="bk" href={href('news')}>
            {t.backToAllNews}
          </a>
        </div>
      </main>
      <Footer />
      <PlanDialog />
    </>
  );
}
