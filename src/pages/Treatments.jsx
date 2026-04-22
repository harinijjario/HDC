import TreatmentsSection from '../components/TreatmentsSection';
import QuoteBand from '../components/QuoteBand';

export default function Treatments({ onBooking }) {
  return (
    <>
      <div style={{ background: '#fcfcfc', padding: '96px 48px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '11px', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: 'rgba(24,24,27,0.5)', marginBottom: '18px' }}>
            What We Offer
          </div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '72px', lineHeight: 1.0, letterSpacing: '-0.035em', color: '#18181b', margin: '0 0 24px' }}>
            Our <span style={{ color: '#c0c4c9', fontWeight: 300 }}>treatments.</span>
          </h1>
          <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: '15px', color: 'rgba(24,24,27,0.6)', lineHeight: 1.8, maxWidth: '560px', marginBottom: '56px' }}>
            Each treatment is planned and delivered by an experienced GDC-registered specialist. We take the time to understand your goals and recommend only what is appropriate for you.
          </p>
        </div>
      </div>
      <TreatmentsSection showHeader={false} />
      <QuoteBand onBooking={onBooking} />
    </>
  );
}
