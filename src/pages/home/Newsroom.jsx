import { useI18n } from '../../i18n.jsx';

export default function Newsroom() {
  const {
    t: { newsroom: t },
    href,
  } = useI18n();

  return (
    <section id="news" aria-labelledby="nwh">
      <div>
        <div className="mh">
          <h2 id="nwh">Newsroom</h2>
          <p>Haarlem, Bali, Malang, Solo, Kinshasa</p>
          <a className="na" href={href('news')}>
            {t.readAllNews}
          </a>
        </div>
        <ul>
          <li className="w1">
            <img
              src="/img/news-test.webp"
              alt={t.fourStudentsAtUniversitasMuhammadiyah}
              width="1300"
              height="975"
              loading="lazy"
            />
            <div>
              <span className="nk">{t.n23November2026Malang}</span>
              <h3>
                <a href={href('newsStudentTest')}>{t.studentsPlayOurGamesFirst}</a>
              </h3>
              <div className="bd">
                <p>{t.atUniversitasMuhammadiyahMalangInformatics}</p>
                <p>{t.thisTimeFourOfThem}</p>
              </div>
            </div>
          </li>
          <li className="w2">
            <img
              src="/img/news-desk.webp"
              alt={t.handsPapersAndALaptop}
              width="840"
              height="630"
              loading="lazy"
            />
            <div>
              <span className="nk">{t.upcoming}</span>
              <h3>
                <a href={href('newsHackathon')}>{t.upcomingHackathonWithNobiLearning}</a>
              </h3>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
          </li>
          <li className="w3">
            <img
              src="/img/news-solo.webp"
              alt={t.threePeopleInConversationAround}
              width="840"
              height="630"
              loading="lazy"
            />
            <div>
              <span className="nk">{t.n18June2026Solo}</span>
              <h3>
                <a href={href('newsSolo')}>{t.aVisitToUniversitasSugeng}</a>
              </h3>
              <p>{t.ourTeamSitsDownWith}</p>
            </div>
          </li>
          <li className="w4">
            <img
              src="/img/news-faculty.webp"
              alt={t.groupPhotoInFrontOf}
              width="840"
              height="630"
              loading="lazy"
            />
            <div>
              <span className="nk">{t.n17June2026Malang}</span>
              <h3>
                <a href={href('newsFaculty')}>{t.withTheFacultyOfEngineering}</a>
              </h3>
              <p>{t.weMeetTheFacultyOf}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
