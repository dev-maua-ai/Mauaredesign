import Header from '../../components/Header.jsx';
import BrandIcon from '../../components/BrandIcon.jsx';
import { useI18n } from '../../i18n.jsx';

export default function Hero() {
  const {
    t: { hero: t },
  } = useI18n();

  return (
    <section id="top" className="dark">
      <canvas id="mos" className="png" aria-hidden="true" />
      <Header />
      <div className="hero">
        <div>
          <h1 aria-label={t.weTrainWhileWeBuild}>
            <span aria-hidden="true">
              <i>{t.weTrain}</i>
            </span>
            <span aria-hidden="true">
              <i>{t.whileWeBuild}</i>
            </span>
          </h1>
          <p className="sub">{t.weTrainCompaniesAndBoards}</p>
        </div>
        <div id="room" role="img" aria-label={t.drawingOfAMeetingRoom}>
          <div id="rm" className="now" aria-hidden="true">
            <div className="halo" />
            <img src="/img/training-room.webp" alt="" width="1536" height="500" />
            <div className="tk" style={{ left: '129px', top: '114px' }}>
              <div className="bx" id="t0" />
            </div>
            <div className="tk" style={{ left: '353px', top: '100px' }}>
              <div className="bx" id="t1" />
            </div>
            <div className="tk" style={{ left: '896px', top: '106px' }}>
              <div className="bx im k0" id="t2">
                <svg className="cat" viewBox="0 0 172 100" preserveAspectRatio="xMidYMid slice">
                  <path fill="#8d7f63" d="M0 0H172V100H0Z" />
                  <path fill="#d8cdb4" d="M48 100C48 84 64 77 86 77S124 84 124 100Z" />
                  <path
                    fill="#ece3cf"
                    d="M59 50L57 17L73 30Q86 26 99 30L115 17L113 50C113 68 101 78 86 78S59 68 59 50Z"
                  />
                  <path
                    d="M75 46v5M97 46v5M86 57v4M86 61q-6 5-10 1M86 61q6 5 10 1M66 56l-17-3M66 61l-17 3M106 56l17-3M106 61l17 3"
                    stroke="#2a2823"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <g className="tie">
                    <path fill="#2a2823" d="M46 100C47 84 58 79 70 77L86 96L102 77C114 79 125 84 126 100Z" />
                    <path fill="#b9ae97" d="M81 82H91L94 100H78Z" />
                  </g>
                  <g className="hat">
                    <path fill="#2a2823" d="M66 6H106V27H118V33H54V27H66Z" />
                    <path fill="#b9ae97" d="M66 20H106V27H66Z" />
                  </g>
                  <g className="sun">
                    <path
                      fill="#2a2823"
                      d="M62 41H83V49Q81 57 73 57T62 49ZM89 41H110V49Q108 57 100 57T89 49ZM80 42H92V45H80Z"
                    />
                  </g>
                </svg>
                <span />
              </div>
            </div>
            <div className="tk" style={{ left: '1122px', top: '114px' }}>
              <div className="bx" id="t3" />
            </div>
            <div id="pro">
              <b>{t.handleThisWeeksRequests}</b>
              <div className="as">
                <span className="a">
                  <BrandIcon name="slack" size={30} aria-hidden="true" />
                </span>
                <span className="a">
                  <BrandIcon name="notion" size={30} aria-hidden="true" />
                </span>
                <span className="a">
                  <BrandIcon name="calendly" size={30} aria-hidden="true" />
                </span>
                <span className="a">
                  <BrandIcon name="hubspot" size={30} aria-hidden="true" />
                </span>
                <span className="a">
                  <BrandIcon name="linear" size={30} aria-hidden="true" />
                </span>
              </div>
              <p id="now" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
