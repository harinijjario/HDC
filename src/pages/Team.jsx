import TeamSection from '../components/TeamSection';

export default function Team() {
  return (
    <>
      <div style={{ background: '#18181b', padding: '96px 48px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '11px', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: '#c0c4c9', marginBottom: '18px' }}>
            Our Specialists
          </div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '72px', lineHeight: 1.0, letterSpacing: '-0.035em', color: '#ffffff', margin: '0 0 24px' }}>
            The people behind<br />
            <span style={{ color: '#c0c4c9', fontWeight: 300 }}>your care.</span>
          </h1>
          <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, maxWidth: '520px', marginBottom: '56px' }}>
            Our team are GDC-registered specialists with years of post-graduate training and a shared commitment to outstanding patient outcomes.
          </p>
        </div>
      </div>
      <TeamSection showHeader={false} />
    </>
  );
}
