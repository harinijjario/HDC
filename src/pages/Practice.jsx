import clinicInterior from '../assets/clinic-interior.png';

export default function Practice() {
  return (
    <div style={{ background: '#fcfcfc', padding: '96px 48px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '80px', alignItems: 'start' }}>
        <div>
          <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '11px', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: 'rgba(24,24,27,0.5)', marginBottom: '18px' }}>
            The Practice
          </div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '56px', lineHeight: 1.05, letterSpacing: '-0.035em', color: '#18181b', marginBottom: '28px' }}>
            A considered space for <span style={{ color: '#c0c4c9', fontWeight: 300 }}>considered care.</span>
          </h1>
          <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: '15px', color: 'rgba(24,24,27,0.65)', lineHeight: 1.85, marginBottom: '24px' }}>
            Our Harborne centre was designed from the ground up to feel unlike a conventional dental practice — calm, architectural, and free from clinical austerity.
          </p>
          <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: '15px', color: 'rgba(24,24,27,0.65)', lineHeight: 1.85 }}>
            Every surface, every light, and every moment of the patient journey has been carefully considered to create a space where you can feel genuinely at ease.
          </p>
        </div>
        <img src={clinicInterior} alt="The practice" style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover', borderRadius: '4px' }} />
      </div>
    </div>
  );
}
