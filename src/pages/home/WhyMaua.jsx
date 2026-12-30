import { useEffect } from 'react';
import { useI18n } from '../../i18n.jsx';
import whyMaua from '../../effects/whyMaua.js';

export default function WhyMaua() {
  const {
    t: { whyMaua: t },
  } = useI18n();
  useEffect(() => whyMaua(), []);
  return (
    <section id="whymaua" aria-labelledby="ymh">
      <div>
        <div className="ym">
          <h2 id="ymh">{t.whyMaua}</h2>
          <p>{t.weBuildYourAiAnd}</p>
        </div>
        <ul className="yl">
          <li>
            <svg viewBox="0 0 280 190" aria-hidden="true">
              <rect className="f" x="92" y="93" width="112" height="84" rx="4" />
              <path className="r o a" style={{ strokeDasharray: 'none' }} d="M-1400 170H0" />
              <path
                className="r"
                pathLength="1"
                d="M0 170H196V86H168V58A28 28 0 0 0 112 58V86H168H84V170H280"
              />
              <g className="p">
                <circle className="k" cx="140" cy="119" r="9" />
                <path className="d" d="M140 122V141" />
              </g>
            </svg>
            <h3>
              <span className="un">{t.safe}</span>
            </h3>
            <p>{t.yourDataIsOnPrivate}</p>
          </li>
          <li>
            <svg viewBox="0 0 280 190" aria-hidden="true">
              <path className="f" d="M97 37H169L202 68V178H97Z" />
              <path className="r" pathLength="1" d="M0 170H194V60L162 30H89V170H280" />
              <g className="p">
                <path className="d" d="M113 68H146M113 91H170" />
                <path className="d" style={{ strokeWidth: '8' }} d="M121 131L136 146L165 115" />
              </g>
            </svg>
            <h3>
              <span className="un">{t.compliant}</span>
            </h3>
            <p>{t.weKeepYourGdprAnd}</p>
          </li>
          <li>
            <svg viewBox="0 0 280 190" aria-hidden="true">
              <circle className="f" cx="88" cy="104" r="62" />
              <path
                className="r"
                pathLength="1"
                d="M0 170C34 170 24 128 40 92C58 50 118 50 122 96C126 142 60 158 56 114C52 70 112 58 134 92C152 122 104 152 84 130C66 108 96 82 114 98C140 122 130 170 172 170H280"
              />
              <g className="p">
                <circle className="k" cx="184" cy="170" r="10" />
                <circle className="k" cx="218" cy="170" r="10" />
                <circle className="k" cx="252" cy="170" r="10" />
              </g>
            </svg>
            <h3>
              <span className="un">{t.builtWithYou}</span>
            </h3>
            <p>{t.weStartWithHowYour}</p>
          </li>
          <li>
            <svg viewBox="0 0 280 190" aria-hidden="true">
              <path
                className="f"
                d="M46 178C46 150 62 141 77 139A21 21 0 1 1 79 139C94 141 108 150 108 178ZM108 178C108 134 128 121 147 119A25 25 0 1 1 149 119C168 121 186 134 186 178ZM186 178C186 150 202 141 217 139A21 21 0 1 1 219 139C234 141 248 150 248 178Z"
              />
              <path
                className="r"
                pathLength="1"
                d="M0 170H38C38 144 52 132 70 132A21 21 0 1 1 70.100 132C88 132 100 144 100 170C100 126 118 112 140 112A25 25 0 1 1 140.100 112C162 112 180 126 180 170C180 144 194 132 210 132A21 21 0 1 1 210.100 132C228 132 242 144 242 170H280"
              />
              <path className="r o z" style={{ strokeDasharray: 'none' }} d="M280 170H1680" />
              <g className="p">
                <path
                  className="k"
                  d="M170 4H212A10 10 0 0 1 222 14V36A10 10 0 0 1 212 46H186L172 58V46H170A10 10 0 0 1 160 36V14A10 10 0 0 1 170 4Z"
                />
                <text x="191" y="33">
                  AI
                </text>
              </g>
            </svg>
            <h3>
              <span className="un">{t.yourTeamKeepsUpWith}</span>
            </h3>
            <p>{t.aTeamRunsItsOwn}</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
