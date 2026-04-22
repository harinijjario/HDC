// Header.jsx — Harborne Dental Collaborative (Monochromatic Modern)

const Header = ({ theme = 'light', activePage = 'home' }) => {
  const isDark = theme === 'dark';

  const bg         = isDark ? '#18181b' : '#fcfcfc';
  const border     = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(24,24,27,0.08)';
  const textColor  = isDark ? '#ffffff' : '#18181b';
  const linkColor  = isDark ? 'rgba(255,255,255,0.7)' : 'rgba(24,24,27,0.7)';
  const subColor   = isDark ? 'rgba(255,255,255,0.5)' : 'rgba(24,24,27,0.5)';
  const logoSrc    = isDark ? '../../assets/logo-white.png' : '../../assets/logo-dark.png';

  const navLinks = [
    ['treatments', 'Treatments'],
    ['team', 'Our Specialists'],
    ['journey', 'Patient Journey'],
    ['about', 'The Practice'],
    ['contact', 'Contact'],
  ];

  const s = {
    nav: {
      position: 'relative', zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '22px 48px', background: bg, borderBottom: `1px solid ${border}`,
    },
    logo: { display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', flexShrink: 0 },
    logoImg: { width: '40px', height: '40px', objectFit: 'contain' },
    logoText: { display: 'flex', flexDirection: 'column', gap: '3px', lineHeight: 1 },
    logoName: {
      fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '14px',
      letterSpacing: '0.06em', textTransform: 'uppercase', color: textColor, whiteSpace: 'nowrap',
    },
    logoSub: {
      fontFamily: "'Manrope', sans-serif", fontWeight: 500, fontSize: '8px',
      letterSpacing: '0.18em', textTransform: 'uppercase', color: subColor, whiteSpace: 'nowrap',
    },
    links: { display: 'flex', gap: '28px', marginLeft: 'auto', marginRight: '32px' },
    link: (active) => ({
      fontFamily: "'Manrope', sans-serif", fontWeight: 500, fontSize: '12px',
      letterSpacing: '0.18em', textTransform: 'uppercase', textDecoration: 'none',
      color: active ? textColor : linkColor, cursor: 'pointer',
      opacity: active ? 1 : 0.8, transition: 'opacity 0.25s ease',
      position: 'relative', paddingBottom: '4px',
      borderBottom: active ? '1px solid #c0c4c9' : '1px solid transparent',
    }),
    cta: {
      fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '11px',
      letterSpacing: '0.16em', textTransform: 'uppercase',
      background: '#c0c4c9', color: '#18181b',
      padding: '12px 24px', borderRadius: '9999px', border: 'none', cursor: 'pointer',
      transition: 'background 0.3s ease',
    },
  };

  return (
    <nav style={s.nav}>
      <div style={s.logo} onClick={()=>window.__navigate && window.__navigate('home')}>
        <img src={logoSrc} alt="Harborne Dental Collaborative" style={s.logoImg}/>
        <div style={s.logoText}>
          <span style={s.logoName}>Harborne Dental</span>
          <span style={s.logoSub}>Collaborative</span>
        </div>
      </div>
      <div style={s.links}>
        {navLinks.map(([key, label]) => (
          <a key={key} style={s.link(activePage === key)} onClick={()=>window.__navigate && window.__navigate(key)}>{label}</a>
        ))}
      </div>
      <button style={s.cta} onClick={()=>window.__openBooking && window.__openBooking()}
        onMouseEnter={e=>e.currentTarget.style.background='#a8acb2'}
        onMouseLeave={e=>e.currentTarget.style.background='#c0c4c9'}>
        Book a Consultation
      </button>
    </nav>
  );
};

Object.assign(window, { Header });
