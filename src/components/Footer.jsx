import { useI18n } from '../i18n.jsx';

export default function Footer() {
  const {
    t: { footer: t },
    href,
  } = useI18n();

  return (
    <footer
      className="dark"
      style={{
        background: '#181814',
        color: '#d6cfc0',
        padding: '36px clamp(20px, 4vw, 56px)',
        fontSize: '15px',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px 40px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <img
          src="/img/logo-cream.png"
          alt="Maua"
          style={{ width: '96px', height: 'auto', display: 'block' }}
        />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 24px' }}>
          <a href={href('news')} style={{ padding: '12px 0' }}>
            {t.news}
          </a>
          <a href={href('contact')} style={{ padding: '12px 0' }}>
            {t.contact}
          </a>
          <a href="https://maua.ai/privacy" style={{ padding: '12px 0' }}>
            {t.privacy}
          </a>
          <a href="https://maua.ai/terms" style={{ padding: '12px 0' }}>
            {t.terms}
          </a>
        </div>
        <div>{t.partOfDuranGroup2026}</div>
      </div>
    </footer>
  );
}
