import { useI18n } from '../../i18n.jsx';

export default function Articles() {
  const {
    t: { articles: t },
  } = useI18n();

  return (
    <main className="nw">
      <div>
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
            <h2>{t.studentsPlayOurGamesFirst}</h2>
            <p className="ld">{t.atUniversitasMuhammadiyahMalangInformatics}</p>
            <p>{t.thisTimeFourOfThem}</p>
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
            <h2>{t.aVisitToUniversitasSugeng}</h2>
            <p className="ld">{t.ourTeamSitsDownWith}</p>
            <p>{t.soloIsOneOfThe}</p>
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
            <h2>{t.withTheFacultyOfEngineering}</h2>
            <p className="ld">{t.weMeetTheFacultyOf}</p>
            <p>{t.weDoOurResearchWith}</p>
          </div>
        </article>
        <article id="one-team" data-g="u">
          <img
            src="/img/news-together.webp"
            alt={t.twoColleaguesTalkOnThe}
            width="840"
            height="630"
            loading="lazy"
          />
          <div>
            <span className="nk">{t.n3June2026}</span>
            <h2>{t.twoCountriesOneTeam}</h2>
            <p className="ld">{t.colleaguesFromTheNetherlandsAnd}</p>
            <p>{t.betweenUsWeSpeakEnglish}</p>
          </div>
        </article>
      </div>
    </main>
  );
}
