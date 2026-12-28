import { useEffect } from 'react';
import { useI18n } from '../../i18n.jsx';
import newsFilter from '../../effects/newsFilter.js';

export default function Articles() {
  const {
    t: { articles: t },
  } = useI18n();
  useEffect(() => newsFilter(), []);
  return (
    <main className="nw">
      <div>
        <div className="nf" role="group" aria-label={t.chooseNews}>
          <button type="button" aria-pressed="true" data-f="">
            {t.allNews}
          </button>
          <button type="button" aria-pressed="false" data-f="t">
            {t.ourExternalTeams}
          </button>
          <button type="button" aria-pressed="false" data-f="u">
            {t.internationalTeamAndUniversities}
          </button>
        </div>
        <article id="development" data-g="t">
          <img
            src="/img/news-office.webp"
            alt={t.sixPeopleTalkAroundA}
            width="894"
            height="670"
            loading="lazy"
          />
          <div>
            <span className="nk">{t.softwareDevelopment}</span>
            <h2>{t.yourSoftwareGetsBetterEvery}</h2>
            <p className="ld">{t.everyMonthWeDevelopOne}</p>
            <p>{t.weLookAtWhereYour}</p>
            <p>{t.smallChangesAreUsuallyDone}</p>
          </div>
        </article>
        <article id="compliance" data-g="t">
          <img
            src="/img/news-desk.webp"
            alt={t.handsOverPapersANotebook}
            width="1200"
            height="1000"
            loading="lazy"
          />
          <div>
            <span className="nk">{t.compliance}</span>
            <h2>{t.whenYourSoftwareChangesThe}</h2>
            <p className="ld">{t.ourTeamKeepsYourGdpr}</p>
            <p>{t.soYouHaveTheRight}</p>
          </div>
        </article>
        <article id="deployment" data-g="t">
          <img
            src="/img/news-keys.webp"
            alt={t.handOnTheKeyboardOf}
            width="1200"
            height="1000"
            loading="lazy"
          />
          <div>
            <span className="nk">{t.deployment}</span>
            <h2>{t.newVersionsRunInA}</h2>
            <p className="ld">{t.weBuildAndTestApart}</p>
            <p>{t.anAgentGoesLiveWhen}</p>
          </div>
        </article>
        <article id="upkeep" data-g="t">
          <img
            src="/img/news-fix.webp"
            alt={t.twoColleaguesLookAtA}
            width="1200"
            height="900"
            loading="lazy"
          />
          <div>
            <span className="nk">{t.upkeep}</span>
            <h2>{t.someoneLooksAfterYourSoftware}</h2>
            <p className="ld">{t.hostingSecurityUpdatesAndSupport}</p>
            <p>{t.whatYouCanCountOn}</p>
            <p>{t.doYouHaveAQuestion}</p>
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
