import PatientJourney from '../components/PatientJourney';
import QuoteBand from '../components/QuoteBand';

export default function Journey({ onBooking }) {
  return (
    <>
      <div style={{ background: '#fcfcfc', padding: '96px 48px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '11px', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: 'rgba(24,24,27,0.5)', marginBottom: '18px' }}>
            What to Expect
          </div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '72px', lineHeight: 1.0, letterSpacing: '-0.035em', color: '#18181b', margin: '0 0 56px' }}>
            The patient <span style={{ color: '#c0c4c9', fontWeight: 300 }}>journey.</span>
          </h1>
        </div>
      </div>
      <PatientJourney showHeader={false} />
      <QuoteBand onBooking={onBooking} />
    </>
  );
}
