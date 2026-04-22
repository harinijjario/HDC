// Hero.jsx — Harborne Dental Collaborative (Monochromatic Modern)
// Full-bleed clinic photo background with semi-transparent dark copy panel on the left

const Hero = ({ onCta, onExplore }) => {
  const s = {
    section: {
      position: 'relative',
      minHeight: '720px',
      backgroundImage: "url('../../assets/clinic-interior.png')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      overflow: 'hidden',
    },
    // Subtle gradient to help left-panel sit nicely over any photo
    photoTint: {
      position: 'absolute', inset: 0,
      background: 'linear-gradient(90deg, rgba(24,24,27,0.25) 0%, rgba(24,24,27,0) 55%)',
      pointerEvents: 'none',
    },
    grid: {
      position: 'relative', zIndex: 2,
      display: 'grid',
      gridTemplateColumns: 'minmax(520px, 46%) 1fr',
      minHeight: '720px',
    },
    // THE transparent copy panel
    left: {
      background: 'rgba(24, 24, 27, 0.72)',
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
      borderRight: '1px solid rgba(192,196,201,0.22)',
      padding: '96px 72px',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      position: 'relative',
    },
    eyebrowRow: { display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '36px' },
    eyebrowDot: { width: '6px', height: '6px', borderRadius: '50%', background: '#c0c4c9' },
    eyebrow: {
      fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '11px',
      letterSpacing: '0.26em', textTransform: 'uppercase', color: '#c0c4c9',
    },
    headline: {
      fontFamily: "'Outfit', sans-serif", fontWeight: 500,
      fontSize: 'clamp(48px, 5.4vw, 74px)', lineHeight: 0.98,
      letterSpacing: '-0.035em', color: '#ffffff', margin: '0 0 28px',
    },
    headlineEm: { fontStyle: 'normal', fontWeight: 300, color: '#c0c4c9' },
    lede: {
      fontFamily: "'Manrope', sans-serif", fontWeight: 400, fontSize: '15px',
      lineHeight: 1.75, color: 'rgba(255,255,255,0.72)',
      maxWidth: '460px', marginBottom: '44px',
    },
    btnRow: { display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '56px' },
    btnBase: {
      fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '12px',
      letterSpacing: '0.16em', textTransform: 'uppercase',
      padding: '15px 32px', borderRadius: '9999px', cursor: 'pointer',
      transition: 'all 0.3s ease', display: 'inline-flex', alignItems: 'center', gap: '8px',
      border: '1px solid transparent',
    },
    btnPrimary: { background: '#c0c4c9', color: '#18181b', borderColor: '#c0c4c9' },
    btnSecondary: { background: 'transparent', color: '#ffffff', borderColor: '#c0c4c9' },
    arrow: { display: 'inline-block', transition: 'transform 0.3s ease' },
    metrics: {
      display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '28px',
      paddingTop: '36px', borderTop: '1px solid rgba(255,255,255,0.12)',
    },
    metricNum: {
      fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '32px',
      lineHeight: 1, color: '#ffffff', letterSpacing: '-0.02em', marginBottom: '8px',
    },
    metricUnit: { color: '#c0c4c9', fontWeight: 300 },
    metricLabel: {
      fontFamily: "'Manrope', sans-serif", fontWeight: 500, fontSize: '10px',
      letterSpacing: '0.18em', textTransform: 'uppercase',
      color: 'rgba(255,255,255,0.5)', lineHeight: 1.4,
    },
    // Right side sits directly over the photo
    right: { position: 'relative' },
    photoCard: {
      position: 'absolute', bottom: '48px', right: '48px',
      background: 'rgba(252,252,252,0.92)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      border: '1px solid rgba(192,196,201,0.4)',
      padding: '22px 26px', maxWidth: '300px', borderRadius: '4px',
    },
    photoCardLabel: {
      fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '10px',
      letterSpacing: '0.24em', textTransform: 'uppercase',
      color: 'rgba(24,24,27,0.55)', marginBottom: '10px',
    },
    photoCardText: {
      fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '17px',
      lineHeight: 1.35, color: '#18181b', letterSpacing: '-0.01em',
    },
    photoCardMeta: {
      display: 'flex', alignItems: 'center', gap: '8px', marginTop: '14px',
      paddingTop: '14px', borderTop: '1px solid rgba(24,24,27,0.1)',
      fontFamily: "'Manrope', sans-serif", fontSize: '10px',
      color: 'rgba(24,24,27,0.55)', letterSpacing: '0.04em',
    },
    photoCardDot: { width: '4px', height: '4px', borderRadius: '50%', background: '#c0c4c9', flexShrink: 0 },
    verticalLabel: {
      position: 'absolute', top: '50%', right: '18px',
      transform: 'translateY(-50%) rotate(180deg)',
      writingMode: 'vertical-rl',
      fontFamily: "'Manrope', sans-serif", fontWeight: 500, fontSize: '10px',
      letterSpacing: '0.36em', textTransform: 'uppercase',
      color: 'rgba(255,255,255,0.55)', mixBlendMode: 'difference',
    },
  };

  const [hoverPrimary, setHoverPrimary]   = React.useState(false);
  const [hoverSecondary, setHoverSecondary] = React.useState(false);

  return (
    <section style={s.section}>
      <div style={s.photoTint}/>
      <div style={s.grid}>
        {/* TRANSPARENT COPY PANEL */}
        <div style={s.left}>
          <div style={s.eyebrowRow}>
            <span style={s.eyebrowDot}/>
            <span style={s.eyebrow}>Specialist Aesthetic Dentistry · Birmingham</span>
          </div>

          <h1 style={s.headline}>
            Considered care.<br/>
            <span style={s.headlineEm}>Refined results.</span>
          </h1>

          <p style={s.lede}>
            A specialist orthodontic and aesthetic dental centre in the heart of Harborne — where clinical precision meets architectural calm. We specialise in outcomes that look, and feel, effortlessly natural.
          </p>

          <div style={s.btnRow}>
            <button
              style={{...s.btnBase, ...s.btnPrimary, background: hoverPrimary ? '#a8acb2' : '#c0c4c9', borderColor: hoverPrimary ? '#a8acb2' : '#c0c4c9'}}
              onMouseEnter={()=>setHoverPrimary(true)} onMouseLeave={()=>setHoverPrimary(false)}
              onClick={onCta}>
              Book a Consultation <span style={{...s.arrow, transform: hoverPrimary ? 'translateX(3px)' : 'translateX(0)'}}>→</span>
            </button>
            <button
              style={{...s.btnBase, ...s.btnSecondary, background: hoverSecondary ? 'rgba(192,196,201,0.1)' : 'transparent'}}
              onMouseEnter={()=>setHoverSecondary(true)} onMouseLeave={()=>setHoverSecondary(false)}
              onClick={onExplore}>
              Explore Treatments
            </button>
          </div>

          <div style={s.metrics}>
            <div>
              <div style={s.metricNum}>15<span style={s.metricUnit}>+</span></div>
              <div style={s.metricLabel}>Years of specialist practice</div>
            </div>
            <div>
              <div style={s.metricNum}>4<span style={s.metricUnit}>.9</span></div>
              <div style={s.metricLabel}>Patient satisfaction rating</div>
            </div>
            <div>
              <div style={s.metricNum}>GDC</div>
              <div style={s.metricLabel}>Registered specialists</div>
            </div>
          </div>
        </div>

        {/* RIGHT — photo shows through */}
        <div style={s.right}>
          <div style={s.verticalLabel}>Harborne · Birmingham · B17</div>
          <div style={s.photoCard}>
            <div style={s.photoCardLabel}>The Practice</div>
            <div style={s.photoCardText}>A calm, architectural environment designed around the patient experience.</div>
            <div style={s.photoCardMeta}>
              <span style={s.photoCardDot}/>
              Reception · Treatment Suites · Consulting Rooms
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { Hero });
