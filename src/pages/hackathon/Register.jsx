import { useState } from 'react';
import { useI18n } from '../../i18n.jsx';

const MAX_EXTRA_MEMBERS = 3;

function Field({ label, wide, type = 'text', ...input }) {
  return (
    <label className={wide ? 'w' : ''}>
      {label}
      <input type={type} {...input} />
    </label>
  );
}

function Choice({ label, options, choose, ...rest }) {
  return (
    <label {...rest}>
      {label}
      <select required>
        <option value="">{choose}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

/** Name, email, study and year of person `n` of the team */
function Person({ n, t }) {
  return (
    <>
      <Field label={t.fullName} name={`n${n}`} required />
      <Field label={t.email} type="email" name={`e${n}`} required />
      <Field label={t.programme} name={`p${n}`} required />
      <Choice label={t.year} options={t.years} choose={t.choose} />
    </>
  );
}

/** Not connected to anything yet: sending only shows where to register */
export default function Register() {
  const {
    t: { register: t },
  } = useI18n();
  const [extra, setExtra] = useState(1);
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="reg" aria-labelledby="rgt">
      <div>
        <h2 id="rgt">{t.title}</h2>
        <p>{t.intro}</p>
        <form onSubmit={submit}>
          <fieldset>
            <legend>{t.team}</legend>
            <Field label={t.teamName} name="team" required />
            <Field label={t.school} name="school" required />
            <Choice className="w" label={t.comeFrom} options={['Universitas', 'SMK']} choose={t.choose} />
          </fieldset>
          <fieldset>
            <legend>{t.leader}</legend>
            <p className="w">{t.leaderNote}</p>
            <Person n={1} t={t} />
            <Field wide label={t.whatsapp} type="tel" name="wa" required />
          </fieldset>
          <div id="mems">
            {Array.from({ length: extra }, (_, i) => (
              <fieldset key={i}>
                <legend>{`${t.member} ${i + 2}`}</legend>
                <Person n={i + 2} t={t} />
              </fieldset>
            ))}
          </div>
          <button
            type="button"
            id="add"
            hidden={extra >= MAX_EXTRA_MEMBERS}
            onClick={() => setExtra(extra + 1)}
          >
            {t.addMember}
          </button>
          <fieldset>
            <legend>{t.skills}</legend>
            <p className="w">{t.skillsNote}</p>
            {t.skillList.map((skill) => (
              <label key={skill} className="c">
                <input type="checkbox" /> {skill}
              </label>
            ))}
            <Field wide label={t.portfolio} type="url" name="link" />
            <label className="w">
              {t.motivation}
              <textarea maxLength="300" rows="4" required />
            </label>
          </fieldset>
          <fieldset>
            <legend>{t.consent}</legend>
            <label className="c w">
              <input type="checkbox" required /> {t.consentData}
            </label>
            <label className="c w">
              <input type="checkbox" required /> {t.consentPhotos}
            </label>
          </fieldset>
          <button type="submit">{t.send}</button>
          <p role="status" hidden={!sent}>
            {t.notConnected} <a href="https://maua.ai/hackathon">maua.ai/hackathon</a>.
          </p>
        </form>
      </div>
    </section>
  );
}
