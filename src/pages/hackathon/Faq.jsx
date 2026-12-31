import { useI18n } from '../../i18n.jsx';

export default function Faq() {
  const {
    t: { faq },
  } = useI18n();
  const half = Math.ceil(faq.length / 2);

  return (
    <section id="hkfaq" aria-labelledby="fqt">
      <div>
        <div className="fqh">
          <h2 id="fqt">FAQ</h2>
        </div>
        <div className="fq">
          {[faq.slice(0, half), faq.slice(half)].map((column, i) => (
            <div key={i}>
              {column.map(({ question, answer }) => (
                <details key={question} name="faq">
                  <summary>
                    {question}
                    <i aria-hidden="true" />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
