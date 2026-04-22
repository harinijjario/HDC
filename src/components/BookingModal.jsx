import { useState } from 'react';

const pillPrimary = {
  fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '12px',
  letterSpacing: '0.16em', textTransform: 'uppercase',
  background: '#c0c4c9', color: '#18181b',
  padding: '14px 30px', borderRadius: '9999px', border: '1px solid #c0c4c9',
  cursor: 'pointer', transition: 'all 0.3s ease', width: '100%', marginTop: '12px',
};

const inputStyle = {
  width: '100%', padding: '12px 16px', borderRadius: '4px',
  border: '1px solid rgba(24,24,27,0.18)', background: '#fff',
  fontFamily: "'Manrope', sans-serif", fontSize: '13px', color: '#18181b',
  outline: 'none', marginBottom: '18px',
};

const labelStyle = {
  fontFamily: "'Manrope', sans-serif", fontSize: '10px', fontWeight: 600,
  letterSpacing: '0.14em', textTransform: 'uppercase',
  color: 'rgba(24,24,27,0.65)', marginBottom: '8px', display: 'block',
};

export default function BookingModal({ onClose }) {
  const [step, setStep] = useState(1);

  return (
    <div
      style={{ position: 'fixed', inset: 0, background: 'rgba(24,24,27,0.7)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        style={{ background: '#fcfcfc', borderRadius: '4px', width: '100%', maxWidth: '560px', overflow: 'hidden', boxShadow: '0 24px 80px rgba(0,0,0,0.4)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Modal header */}
        <div style={{ background: '#18181b', padding: '32px 36px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '10px', fontWeight: 600, letterSpacing: '0.24em', textTransform: 'uppercase', color: '#c0c4c9', marginBottom: '8px' }}>
              Harborne Dental Collaborative
            </div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '26px', color: '#fff', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              Book a Consultation
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', fontSize: '22px', cursor: 'pointer', lineHeight: 1 }}>×</button>
        </div>

        {/* Modal body */}
        <div style={{ padding: '36px' }}>
          {step === 1 && (
            <>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '20px', color: '#18181b', marginBottom: '26px', letterSpacing: '-0.02em' }}>Your details</div>
              <label style={labelStyle}>Full Name</label>
              <input style={inputStyle} placeholder="e.g. Sarah Johnson" />
              <label style={labelStyle}>Email Address</label>
              <input style={inputStyle} placeholder="sarah@example.co.uk" />
              <label style={labelStyle}>Telephone</label>
              <input style={inputStyle} placeholder="07700 000 000" />
              <label style={labelStyle}>Treatment Interest</label>
              <select style={{ ...inputStyle, marginBottom: 0 }}>
                <option>Invisible Aligners</option>
                <option>Fixed Braces</option>
                <option>Teeth Whitening</option>
                <option>Dental Implants</option>
                <option>Composite Bonding</option>
                <option>General Enquiry</option>
              </select>
              <button style={pillPrimary} onClick={() => setStep(2)}>Continue →</button>
            </>
          )}

          {step === 2 && (
            <>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '20px', color: '#18181b', marginBottom: '26px', letterSpacing: '-0.02em' }}>Preferred appointment</div>
              <label style={labelStyle}>Preferred Date</label>
              <input style={inputStyle} type="date" />
              <label style={labelStyle}>Preferred Time</label>
              <select style={inputStyle}>
                <option>Morning (8:30 – 12:00)</option>
                <option>Afternoon (12:00 – 17:00)</option>
                <option>Evening (17:00 – 19:00)</option>
              </select>
              <label style={labelStyle}>Additional Notes</label>
              <textarea style={{ ...inputStyle, height: '90px', resize: 'vertical' }} placeholder="Tell us anything that would help us prepare…" />
              <button style={pillPrimary} onClick={() => setStep(3)}>Request Consultation →</button>
              <div
                style={{ textAlign: 'center', marginTop: '14px', fontFamily: "'Manrope', sans-serif", fontSize: '11px', color: 'rgba(24,24,27,0.5)', cursor: 'pointer', letterSpacing: '0.1em', textTransform: 'uppercase' }}
                onClick={() => setStep(1)}
              >
                ← Back
              </div>
            </>
          )}

          {step === 3 && (
            <div style={{ textAlign: 'center', padding: '28px 0' }}>
              <svg width="56" height="56" viewBox="0 0 48 48" fill="none" style={{ margin: '0 auto 24px', display: 'block' }}>
                <circle cx="24" cy="24" r="23" stroke="#c0c4c9" strokeWidth="1.5" />
                <path d="M15 24l6 6 12-12" stroke="#18181b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '26px', color: '#18181b', marginBottom: '14px', letterSpacing: '-0.02em' }}>
                Request received
              </div>
              <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '13px', color: 'rgba(24,24,27,0.55)', lineHeight: 1.7, maxWidth: '380px', margin: '0 auto 26px' }}>
                Thank you. A member of our team will be in touch within one working day to confirm your consultation.
              </div>
              <button style={{ ...pillPrimary, width: 'auto', padding: '13px 32px' }} onClick={onClose}>Close</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
