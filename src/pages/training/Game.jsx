import { useI18n } from '../../i18n.jsx';

export default function Game() {
  const {
    t: { game: t },
  } = useI18n();

  return (
    <section id="done" aria-labelledby="dh">
      <div>
        <img src="/img/2-boardroom.jpg" alt={t.drawingOfBoardMembersLeaning} />
        <div className="dt">
          <h2 id="dh">{t.itStartsWithAGame}</h2>
          <ol className="stp">
            <li>{t.playOneSessionEveryoneSees}</li>
            <li>{t.buildThenYourOwnCases}</li>
            <li>{t.runAfterTwelveWeeksYour}</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
