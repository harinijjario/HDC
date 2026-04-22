import logoWhite from '../assets/logo-white.png';

const COL_TREATMENTS = ['Invisible Aligners', 'Fixed Braces', 'Teeth Whitening', 'Dental Implants', 'Composite Bonding', 'Hygiene'];
const COL_PRACTICE   = ['Our Specialists', 'Patient Journey', 'The Practice', 'News', 'Referrals', 'Contact'];

export default function Footer() {
  const linkStyle = {
    display: 'block', fontFamily: "'Manrope', sans-serif", fontSize: '13px',
    color: 'rgba(255,255,255,0.55)', marginBottom: '10px', cursor: 'pointer',
    transition: 'color 0.2s ease',
  };
  const colHeading = {
    fontFamily: "'Manrope', sans-serif", fontSize: '10px', fontWeight: 600,
    letterSpacing: '0.24em', textTransform: 'uppercase', color: '#c0c4c9', marginBottom: '18px',
  };

  return (
    <footer style={{ background: '#0f0f11', padding: '72px 48px 36px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '48px', marginBottom: '64px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <img src={logoWhite} alt="Harborne Dental Collaborative" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
              <div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '14px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#ffffff', lineHeight: 1 }}>
                  Harborne Dental
                </div>
                <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '8px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#c0c4c9', marginTop: '4px' }}>
                  Collaborative
                </div>
              </div>
            </div>
            <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.42)', lineHeight: 1.7, maxWidth: '280px' }}>
              Specialist orthodontic and aesthetic dental care in the heart of Harborne, Birmingham.
            </p>
          </div>

          <div>
            <div style={colHeading}>Treatments</div>
            {COL_TREATMENTS.map(l => <a key={l} style={linkStyle}>{l}</a>)}
          </div>

          <div>
            <div style={colHeading}>Practice</div>
            {COL_PRACTICE.map(l => <a key={l} style={linkStyle}>{l}</a>)}
          </div>

          <div>
            <div style={colHeading}>Visit Us</div>
            <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.85 }}>
              Harborne Dental Collaborative<br />
              123 High Street<br />
              Harborne<br />
              Birmingham, B17 9PP<br /><br />
              0121 496 0000<br />
              hello@harborne.dental
            </div>
          </div>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.07)', margin: '0 0 28px' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em' }}>
            © 2026 Harborne Dental Collaborative Ltd.
          </span>
          <span style={{ fontFamily: "'Manrope', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.06em' }}>
            Registered with the General Dental Council
          </span>
        </div>
      </div>
    </footer>
  );
}
