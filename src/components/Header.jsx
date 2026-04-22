import { Link, useLocation } from 'react-router-dom';
import logoDark from '../assets/logo-dark.png';
import logoWhite from '../assets/logo-white.png';

const NAV_LINKS = [
  ['/treatments', 'Treatments'],
  ['/team', 'Our Specialists'],
  ['/journey', 'Patient Journey'],
  ['/practice', 'The Practice'],
  ['/contact', 'Contact'],
];

export default function Header({ theme = 'light', onBooking }) {
  const { pathname } = useLocation();
  const isDark = theme === 'dark';

  const bg        = isDark ? '#18181b' : '#fcfcfc';
  const border    = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(24,24,27,0.08)';
  const textColor = isDark ? '#ffffff' : '#18181b';
  const subColor  = isDark ? 'rgba(255,255,255,0.5)' : 'rgba(24,24,27,0.5)';
  const logoSrc   = isDark ? logoWhite : logoDark;

  return (
    <nav style={{
      position: 'relative', zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '22px 48px', background: bg, borderBottom: `1px solid ${border}`,
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
        <img src={logoSrc} alt="Harborne Dental Collaborative" style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', lineHeight: 1 }}>
          <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '14px', letterSpacing: '0.06em', textTransform: 'uppercase', color: textColor, whiteSpace: 'nowrap' }}>
            Harborne Dental
          </span>
          <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 500, fontSize: '8px', letterSpacing: '0.18em', textTransform: 'uppercase', color: subColor, whiteSpace: 'nowrap' }}>
            Collaborative
          </span>
        </div>
      </Link>

      <div style={{ display: 'flex', gap: '28px', marginLeft: 'auto', marginRight: '32px' }}>
        {NAV_LINKS.map(([path, label]) => {
          const active = pathname === path;
          return (
            <Link
              key={path}
              to={path}
              style={{
                fontFamily: "'Manrope', sans-serif", fontWeight: 500, fontSize: '12px',
                letterSpacing: '0.18em', textTransform: 'uppercase',
                color: active ? textColor : (isDark ? 'rgba(255,255,255,0.7)' : 'rgba(24,24,27,0.7)'),
                paddingBottom: '4px',
                borderBottom: active ? '1px solid #c0c4c9' : '1px solid transparent',
                transition: 'opacity 0.25s ease',
              }}
            >
              {label}
            </Link>
          );
        })}
      </div>

      <button
        onClick={onBooking}
        style={{
          fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '11px',
          letterSpacing: '0.16em', textTransform: 'uppercase',
          background: '#c0c4c9', color: '#18181b',
          padding: '12px 24px', borderRadius: '9999px', border: '1px solid #c0c4c9',
          transition: 'background 0.3s ease',
        }}
        onMouseEnter={e => e.currentTarget.style.background = '#a8acb2'}
        onMouseLeave={e => e.currentTarget.style.background = '#c0c4c9'}
      >
        Book a Consultation
      </button>
    </nav>
  );
}
