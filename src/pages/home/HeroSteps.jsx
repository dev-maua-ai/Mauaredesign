import BrandIcon from '../../components/BrandIcon.jsx';
import Ring from '../../components/Ring.jsx';

function StepIcon({ step, size, stroke }) {
  if (step.brand) return <BrandIcon name={step.brand} size={size} />;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path
        d={step.d}
        fill="none"
        stroke={stroke}
        strokeWidth="1.900"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Row({ icon, running, done }) {
  return (
    <div className="it">
      <div>
        <div className="row">
          {icon}
          <span className="sw">
            <span />
            <span>{running}</span>
            <span>{done}</span>
          </span>
          <Ring size={19} />
        </div>
      </div>
    </div>
  );
}

/** Lines in the chat on the phone */
export function StepRows({ steps, copy }) {
  return (
    <>
      <Row
        icon={<img className="mk" src="/img/maua-favicon.png" alt="" width="34" height="34" />}
        running={copy.usingMauaToolwireBusy}
        done={copy.usingMauaToolwire}
      />
      {steps.map((s) => (
        <Row key={s.n} icon={<StepIcon step={s} size={21} stroke="#c00" />} running={s.a} done={s.r} />
      ))}
    </>
  );
}

/** Glass cards floating around the phone */
export function StepCards({ steps }) {
  return steps.map((s) => (
    <div className="card" key={s.n}>
      <div className="r" style={{ alignItems: 'flex-start' }}>
        <span className={s.brand ? 'tile' : 'tile own'}>
          <StepIcon step={s} size={s.brand ? 42 : 44} stroke="#fffdf9" />
        </span>
        <Ring size={38} />
      </div>
      <b>{s.n}</b>
      <div className="sw">
        <span>{s.w}</span>
        <span>{s.a}</span>
        <span>{s.r}</span>
      </div>
    </div>
  ));
}

/** Light beams between the phone and each card */
export function StepBeams({ steps }) {
  return steps.map((s) => {
    const left = s.x < 400;
    const x = s.x + (left ? 270 : 22);
    const y = s.y + 130;
    const y0 = Math.max(260, Math.min(1080, y + (y > 700 ? -70 : 90)));
    const x0 = (left ? 296 : 826) - (y0 - 165) * 0.15;
    return (
      <path
        key={s.n}
        d={`M${x0} ${y0}C${left ? x0 - 60 : x0 + 60} ${y0} ${left ? x + 50 : x - 50} ${y} ${x} ${y}`}
      />
    );
  });
}
