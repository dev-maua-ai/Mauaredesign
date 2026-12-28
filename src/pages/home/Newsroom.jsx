import { useI18n } from '../../i18n.jsx';

export default function Newsroom() {
  const {
    t: { newsroom: t },
    href,
  } = useI18n();

  return (
    <section id="news" aria-labelledby="nwh">
      <div>
        <h2 id="nwh">Newsroom</h2>
        <ul className="n1">
          <li className="big">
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
                <a href={href('news', '#student-test')}>{t.studentsPlayOurGamesFirst}</a>
              </h3>
              <p>{t.atUniversitasMuhammadiyahMalangInformatics}</p>
            </div>
          </li>
          <li>
            <img
              src="/img/news-desk.webp"
              alt={t.handsOverPapersANotebook}
              width="1200"
              height="1000"
              loading="lazy"
            />
            <div>
              <span className="nk">{t.compliance}</span>
              <h3>
                <a href={href('news', '#compliance')}>{t.whenYourSoftwareChangesThe}</a>
              </h3>
              <p>{t.ourTeamKeepsYourGdpr}</p>
            </div>
          </li>
          <li>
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
                <a href={href('news', '#faculty')}>{t.withTheFacultyOfEngineering}</a>
              </h3>
              <p>{t.weMeetTheFacultyOf}</p>
            </div>
          </li>
          <li>
            <img
              src="/img/news-keys.webp"
              alt={t.handOnTheKeyboardOf}
              width="1200"
              height="1000"
              loading="lazy"
            />
            <div>
              <span className="nk">{t.deployment}</span>
              <h3>
                <a href={href('news', '#deployment')}>{t.newVersionsRunInA}</a>
              </h3>
              <p>{t.weBuildAndTestApart}</p>
            </div>
          </li>
        </ul>
        <div className="nz">
          <a className="na" href={href('news')}>
            {t.readAllNews}
          </a>
        </div>
      </div>
    </section>
  );
}
