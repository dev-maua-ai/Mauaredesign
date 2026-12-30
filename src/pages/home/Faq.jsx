import { useI18n } from '../../i18n.jsx';

export default function Faq() {
  const {
    t: { faq: t },
  } = useI18n();

  return (
    <section id="faq" aria-labelledby="fqt">
      <div>
        <div className="fqh">
          <svg viewBox="0 0 80 40" aria-hidden="true">
            <path fill="#e40706" d="M2 6C22 3 43 8 58 21L63 13 78 33 53 33 56 27C41 15 22 10 3 12Z" />
          </svg>
          <h2 id="fqt">{t.askTheHardOnes}</h2>
          <svg viewBox="0 0 80 40" aria-hidden="true">
            <path fill="#e40706" d="M2 6C22 3 43 8 58 21L63 13 78 33 53 33 56 27C41 15 22 10 3 12Z" />
          </svg>
        </div>
        <div className="fq">
          <div>
            <details name="faq">
              <summary>{t.realPeopleOrAi}</summary>
              <p>{t.bothWithAClearSplit}</p>
            </details>
            <details name="faq">
              <summary>{t.doYouComeOnSite}</summary>
              <p>{t.whenYouNeedItWe}</p>
            </details>
            <details name="faq">
              <summary>{t.whereDoesSensitiveDataLive}</summary>
              <p>{t.byDefaultOnPrivateServers}</p>
            </details>
            <details name="faq">
              <summary>{t.whatDoesItCost}</summary>
              <p>{t.aFixedAmountPerMonth}</p>
            </details>
          </div>
          <div>
            <details name="faq">
              <summary>{t.howFastIsFast}</summary>
              <p>{t.aHumanRepliesWithin4}</p>
            </details>
            <details name="faq">
              <summary>{t.whatIfWeNeedMore}</summary>
              <p>{t.everyMonthWeBuildOne}</p>
            </details>
            <details name="faq">
              <summary>{t.canWeLeave}</summary>
              <p>{t.mostSubscriptionsStartWithThree}</p>
            </details>
            <details name="faq">
              <summary>{t.weHaveNoItDepartment}</summary>
              <p>{t.yesThenWeAreYour}</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
