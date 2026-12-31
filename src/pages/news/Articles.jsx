import { useI18n } from '../../i18n.jsx';

export default function Articles() {
  const {
    t: { articles: t },
    href,
  } = useI18n();

  return (
    <main className="nw">
      <div>
        <article id="hackathon" data-g="u">
          <img
            src="/img/news-desk.webp"
            alt={t.handsPapersAndALaptop}
            width="840"
            height="630"
            loading="lazy"
          />
          <div>
            <span className="nk">{t.upcoming}</span>
            <h2>
              <a href={href('newsHackathon')}>{t.upcomingHackathonWithNobiLearning}</a>
            </h2>
            <p className="ld">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio praesent libero sed
              cursus ante dapibus diam.
            </p>
            <p>
              Sed nisi nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum praesent mauris, fusce
              nec tellus sed augue semper porta.
            </p>
            <a className="rm" href={href('newsHackathon')}>
              {t.readMore}
            </a>
          </div>
        </article>
        <article id="student-test" data-g="u">
          <img
            src="/img/news-test.webp"
            alt={t.fourStudentsAtUniversitasMuhammadiyah}
            width="1300"
            height="975"
            loading="lazy"
          />
          <div>
            <span className="nk">{t.n23November2026Malang}</span>
            <h2>
              <a href={href('newsStudentTest')}>{t.studentsPlayOurGamesFirst}</a>
            </h2>
            <p className="ld">{t.atUniversitasMuhammadiyahMalangInformatics}</p>
            <p>{t.thisTimeFourOfThem}</p>
            <a className="rm" href={href('newsStudentTest')}>
              {t.readMore}
            </a>
          </div>
        </article>
        <article id="solo" data-g="u">
          <img
            src="/img/news-solo.webp"
            alt={t.threePeopleInConversationAround}
            width="840"
            height="630"
            loading="lazy"
          />
          <div>
            <span className="nk">{t.n18June2026Solo}</span>
            <h2>
              <a href={href('newsSolo')}>{t.aVisitToUniversitasSugeng}</a>
            </h2>
            <p className="ld">{t.ourTeamSitsDownWith}</p>
            <p>{t.soloIsOneOfThe}</p>
            <a className="rm" href={href('newsSolo')}>
              {t.readMore}
            </a>
          </div>
        </article>
        <article id="faculty" data-g="u">
          <img
            src="/img/news-faculty.webp"
            alt={t.groupPhotoInFrontOf}
            width="840"
            height="630"
            loading="lazy"
          />
          <div>
            <span className="nk">{t.n17June2026Malang}</span>
            <h2>
              <a href={href('newsFaculty')}>{t.withTheFacultyOfEngineering}</a>
            </h2>
            <p className="ld">{t.weMeetTheFacultyOf}</p>
            <p>{t.weDoOurResearchWith}</p>
            <a className="rm" href={href('newsFaculty')}>
              {t.readMore}
            </a>
          </div>
        </article>
      </div>
    </main>
  );
}
