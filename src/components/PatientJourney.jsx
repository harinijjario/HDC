const STEPS = [
  { num: '01', title: 'Initial Consultation', desc: 'A thorough examination and honest conversation about your goals, expectations, and the treatment options most suited to you.' },
  { num: '02', title: 'Treatment Planning',   desc: 'Your specialist designs a precise, personalised treatment plan. You will receive a clear written outline of every stage.' },
  { num: '03', title: 'Active Treatment',     desc: 'We carry out treatment with care and precision. Regular review appointments ensure everything progresses as planned.' },
  { num: '04', title: 'Long-Term Maintenance', desc: 'We support you through retention and maintenance to protect your results for years to come.' },
];

export default function PatientJourney({ showHeader = true }) {
  return (
    <section style={{ background: '#fcfcfc', padding: '112px 48px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {showHeader && (
          <>
            <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '11px', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: 'rgba(24,24,27,0.5)', marginBottom: '18px' }}>
              What to Expect
            </div>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '52px', lineHeight: 1.05, letterSpacing: '-0.03em', color: '#18181b', margin: '0 0 64px' }}>
              The patient <span style={{ color: '#c0c4c9', fontWeight: 300 }}>journey.</span>
            </h2>
          </>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px' }}>
          {STEPS.map(({ num, title, desc }) => (
            <div key={num}>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 300, fontSize: '56px', color: 'rgba(24,24,27,0.15)', lineHeight: 1, marginBottom: '18px', letterSpacing: '-0.02em' }}>
                {num}
              </div>
              <div style={{ width: '28px', height: '1px', background: '#c0c4c9', marginBottom: '16px' }} />
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '20px', color: '#18181b', lineHeight: 1.2, letterSpacing: '-0.02em', marginBottom: '12px' }}>
                {title}
              </div>
              <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '13px', color: 'rgba(24,24,27,0.6)', lineHeight: 1.7 }}>
                {desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
