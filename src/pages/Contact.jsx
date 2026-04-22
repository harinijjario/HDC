const fieldLabel = {
  display: 'block', fontFamily: "'Manrope', sans-serif", fontSize: '10px',
  fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase',
  color: 'rgba(24,24,27,0.65)', marginBottom: '8px',
};

const fieldInput = {
  width: '100%', padding: '12px 16px', borderRadius: '4px',
  border: '1px solid rgba(24,24,27,0.18)', background: '#fcfcfc',
  fontFamily: "'Manrope', sans-serif", fontSize: '13px', color: '#18181b', outline: 'none',
};

const infoLabel = {
  fontFamily: "'Manrope', sans-serif", fontSize: '10px', fontWeight: 600,
  letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(24,24,27,0.45)', marginBottom: '8px',
};

export default function Contact() {
  return (
    <div style={{ background: '#fcfcfc', padding: '112px 48px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }}>
        <div>
          <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '11px', fontWeight: 600, letterSpacing: '0.26em', textTransform: 'uppercase', color: 'rgba(24,24,27,0.5)', marginBottom: '18px' }}>
            Get in Touch
          </div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '56px', lineHeight: 1.05, letterSpacing: '-0.035em', color: '#18181b', marginBottom: '28px' }}>
            We'd love to <span style={{ color: '#c0c4c9', fontWeight: 300 }}>hear from you.</span>
          </h1>
          <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: '14px', color: 'rgba(24,24,27,0.6)', lineHeight: 1.85, marginBottom: '40px', maxWidth: '440px' }}>
            Whether you have a question about a treatment, would like to book a consultation, or simply want to find out more about our practice — our team is here to help.
          </p>
          <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '13px', color: '#18181b', lineHeight: 2 }}>
            <div style={infoLabel}>Address</div>
            123 High Street, Harborne, Birmingham B17 9PP<br /><br />
            <div style={infoLabel}>Telephone</div>
            0121 496 0000<br /><br />
            <div style={infoLabel}>Email</div>
            hello@harborne.dental
          </div>
        </div>

        <div style={{ background: '#ffffff', borderRadius: '4px', padding: '44px', boxShadow: '0 4px 24px rgba(24,24,27,0.06)', border: '1px solid rgba(24,24,27,0.06)' }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '24px', color: '#18181b', marginBottom: '32px', letterSpacing: '-0.02em' }}>
            Send us a message
          </div>
          {['Full Name', 'Email Address', 'Telephone'].map(l => (
            <div key={l} style={{ marginBottom: '18px' }}>
              <label style={fieldLabel}>{l}</label>
              <input style={fieldInput} />
            </div>
          ))}
          <div style={{ marginBottom: '22px' }}>
            <label style={fieldLabel}>Message</label>
            <textarea style={{ ...fieldInput, height: '130px', resize: 'vertical' }} />
          </div>
          <button
            style={{
              fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '12px',
              letterSpacing: '0.16em', textTransform: 'uppercase',
              background: '#c0c4c9', color: '#18181b',
              padding: '14px 30px', borderRadius: '9999px', border: '1px solid #c0c4c9',
              width: '100%', cursor: 'pointer', transition: 'all 0.3s ease',
            }}
          >
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
}
