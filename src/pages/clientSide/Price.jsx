import { useI18n } from '../../i18n.jsx';

export default function Price() {
  const {
    t: { price: t },
  } = useI18n();

  return (
    <section className="s1 dark">
      <div>
        <h2>{t.howWeStart}</h2>
        <ol className="stp5" style={{ '--n': '4' }}>
          <li>
            <b>{t.theCall}</b>
            <p>{t.in20MinutesWeMap}</p>
          </li>
          <li>
            <b>{t.monthOne}</b>
            <p>{t.wePutStorageAndContracts}</p>
          </li>
          <li>
            <b>{t.everyMonth}</b>
            <p>{t.oneMoreAgentAndA}</p>
          </li>
          <li>
            <b>{t.ifYouStop}</b>
            <p>{t.whatWeBuiltSpecificallyFor}</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
