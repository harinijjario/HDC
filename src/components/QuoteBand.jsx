export default function QuoteBand({ onBooking }) {
  return (
    <section style={{ background: '#c0c4c9', padding: '88px 48px', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        fontFamily: "'Outfit', sans-serif", fontWeight: 300, fontSize: '140px',
        color: 'rgba(24,24,27,0.08)', position: 'absolute', top: '20px', left: '40px', lineHeight: 1,
      }}>"</div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '80px', alignItems: 'center', position: 'relative' }}>
        <div>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 400, fontSize: 'clamp(26px, 2.6vw, 36px)', color: '#18181b', lineHeight: 1.3, letterSpacing: '-0.02em' }}>
            The level of care and attention I received was unlike anything I'd experienced at a dental practice before.
          </div>
          <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(24,24,27,0.55)', marginTop: '22px' }}>
            — Patient · Invisible Aligner Treatment · 2024
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '32px', color: '#18181b', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
            Ready to begin your journey?
          </div>
          <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '13px', color: 'rgba(24,24,27,0.65)', lineHeight: 1.75, maxWidth: '400px' }}>
            Book a no-obligation consultation with one of our specialists. We will take the time to understand your goals and outline the most appropriate treatment pathway.
          </div>
          <button
            onClick={onBooking}
            style={{
              fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '12px',
              letterSpacing: '0.16em', textTransform: 'uppercase',
              background: '#18181b', color: '#ffffff', border: '1px solid #18181b',
              padding: '14px 30px', borderRadius: '9999px', cursor: 'pointer',
              alignSelf: 'flex-start', marginTop: '8px', transition: 'all 0.3s ease',
            }}
          >
            Book a Consultation →
          </button>
        </div>
      </div>
    </section>
  );
}
