// Footer.jsx — Harborne Dental Collaborative (Monochromatic Modern)

const Footer = () => {
  const s = {
    footer: { background: '#0f0f11', padding: '72px 48px 36px', borderTop: '1px solid rgba(255,255,255,0.06)' },
    inner: { maxWidth: '1280px', margin: '0 auto' },
    top: { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '48px', marginBottom: '64px' },
    logoRow: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' },
    logoImg: { width: '36px', height: '36px', objectFit: 'contain' },
    logoName: { fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '14px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#ffffff', lineHeight: 1 },
    logoSub: { fontFamily: "'Manrope', sans-serif", fontSize: '8px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#c0c4c9', marginTop: '4px' },
    tagline: { fontFamily: "'Manrope', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.42)', lineHeight: 1.7, maxWidth: '280px' },
    colHeading: { fontFamily: "'Manrope', sans-serif", fontSize: '10px', fontWeight: 600, letterSpacing: '0.24em', textTransform: 'uppercase', color: '#c0c4c9', marginBottom: '18px' },
    colLink: { display: 'block', fontFamily: "'Manrope', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.55)', marginBottom: '10px', textDecoration: 'none', cursor: 'pointer', transition: 'color 0.2s ease' },
    address: { fontFamily: "'Manrope', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.85 },
    divider: { border: 'none', borderTop: '1px solid rgba(255,255,255,0.07)', margin: '0 0 28px' },
    bottom: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' },
    copy: { fontFamily: "'Manrope', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em' },
    reg: { fontFamily: "'Manrope', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.06em' },
  };

  return (
    <footer style={s.footer}>
      <div style={s.inner}>
        <div style={s.top}>
          <div>
            <div style={s.logoRow}>
              <img src="../../assets/logo-white.png" alt="Harborne Dental Collaborative" style={s.logoImg}/>
              <div>
                <div style={s.logoName}>Harborne Dental</div>
                <div style={s.logoSub}>Collaborative</div>
              </div>
            </div>
            <p style={s.tagline}>Specialist orthodontic and aesthetic dental care in the heart of Harborne, Birmingham.</p>
          </div>
          <div>
            <div style={s.colHeading}>Treatments</div>
            {['Invisible Aligners','Fixed Braces','Teeth Whitening','Dental Implants','Composite Bonding','Hygiene'].map(l=><a key={l} style={s.colLink}>{l}</a>)}
          </div>
          <div>
            <div style={s.colHeading}>Practice</div>
            {['Our Specialists','Patient Journey','The Practice','News','Referrals','Contact'].map(l=><a key={l} style={s.colLink}>{l}</a>)}
          </div>
          <div>
            <div style={s.colHeading}>Visit Us</div>
            <div style={s.address}>
              Harborne Dental Collaborative<br/>
              123 High Street<br/>
              Harborne<br/>
              Birmingham, B17 9PP<br/><br/>
              0121 496 0000<br/>
              hello@harborne.dental
            </div>
          </div>
        </div>
        <hr style={s.divider}/>
        <div style={s.bottom}>
          <span style={s.copy}>© 2026 Harborne Dental Collaborative Ltd.</span>
          <span style={s.reg}>Registered with the General Dental Council</span>
        </div>
      </div>
    </footer>
  );
};

Object.assign(window, { Footer });
