import { useI18n } from '../../i18n.jsx';

export default function TeamPhoto() {
  const {
    t: { teamPhoto: t },
  } = useI18n();

  return (
    <section className="s1 tmw">
      <div>
        <h2>{t.whatOurTeamDoesFor}</h2>
        <ul className="tm4">
          <li>
            <img
              src="/img/news-office.webp"
              alt={t.sixPeopleTalkAroundA}
              width="894"
              height="670"
              loading="lazy"
            />
            <div>
              <h3>{t.yourSoftwareGetsBetterEvery}</h3>
              <p>{t.everyMonthWeDevelopOne}</p>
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
              <h3>{t.whenYourSoftwareChangesThe}</h3>
              <p>{t.ourTeamKeepsYourGdpr}</p>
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
              <h3>{t.newVersionsRunInA}</h3>
              <p>{t.weBuildAndTestApart}</p>
            </div>
          </li>
          <li>
            <img
              src="/img/news-care.webp"
              alt={t.someoneTypesOnALaptop}
              width="1000"
              height="750"
              loading="lazy"
            />
            <div>
              <h3>{t.someoneLooksAfterYourSoftware}</h3>
              <p>{t.hostingSecurityUpdatesAndSupport}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
