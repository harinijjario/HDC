import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import clinicInterior from '../assets/clinic-interior.png';

export default function Hero({ onBooking }) {
  const navigate = useNavigate();
  const [hoverPrimary, setHoverPrimary] = useState(false);
  const [hoverSecondary, setHoverSecondary] = useState(false);

  const btnBase = {
    fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '12px',
    letterSpacing: '0.16em', textTransform: 'uppercase',
    padding: '15px 32px', borderRadius: '9999px', cursor: 'pointer',
    transition: 'all 0.3s ease', display: 'inline-flex', alignItems: 'center', gap: '8px',
    border: '1px solid transparent',
  };

  return (
    <section style={{
      position: 'relative', minHeight: '720px',
      backgroundImage: `url(${clinicInterior})`,
      backgroundSize: 'cover', backgroundPosition: 'center',
      overflow: 'hidden',
    }}>
      {/* Subtle photo tint */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(90deg, rgba(24,24,27,0.25) 0%, rgba(24,24,27,0) 55%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'relative', zIndex: 2,
        display: 'grid', gridTemplateColumns: 'minmax(520px, 46%) 1fr',
        minHeight: '720px',
      }}>
        {/* Semi-transparent copy panel */}
        <div style={{
          background: 'rgba(24, 24, 27, 0.72)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderRight: '1px solid rgba(192,196,201,0.22)',
          padding: '96px 72px',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '36px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#c0c4c9', flexShrink: 0 }} />
            <span style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '11px', letterSpacing: '0.26em', textTransform: 'uppercase', color: '#c0c4c9' }}>
              Specialist Aesthetic Dentistry · Birmingham
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Outfit', sans-serif", fontWeight: 500,
            fontSize: 'clamp(48px, 5.4vw, 74px)', lineHeight: 0.98,
            letterSpacing: '-0.035em', color: '#ffffff', margin: '0 0 28px',
          }}>
            Considered care.<br />
            <span style={{ fontStyle: 'normal', fontWeight: 300, color: '#c0c4c9' }}>Refined results.</span>
          </h1>

          <p style={{
            fontFamily: "'Manrope', sans-serif", fontWeight: 400, fontSize: '15px',
            lineHeight: 1.75, color: 'rgba(255,255,255,0.72)',
            maxWidth: '460px', marginBottom: '44px',
          }}>
            A specialist orthodontic and aesthetic dental centre in the heart of Harborne — where clinical precision meets architectural calm. We specialise in outcomes that look, and feel, effortlessly natural.
          </p>

          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '56px' }}>
            <button
              style={{ ...btnBase, background: hoverPrimary ? '#a8acb2' : '#c0c4c9', color: '#18181b', borderColor: hoverPrimary ? '#a8acb2' : '#c0c4c9' }}
              onMouseEnter={() => setHoverPrimary(true)}
              onMouseLeave={() => setHoverPrimary(false)}
              onClick={onBooking}
            >
              Book a Consultation
              <span style={{ transition: 'transform 0.3s ease', transform: hoverPrimary ? 'translateX(3px)' : 'translateX(0)' }}>→</span>
            </button>
            <button
              style={{ ...btnBase, background: hoverSecondary ? 'rgba(192,196,201,0.1)' : 'transparent', color: '#ffffff', borderColor: '#c0c4c9' }}
              onMouseEnter={() => setHoverSecondary(true)}
              onMouseLeave={() => setHoverSecondary(false)}
              onClick={() => navigate('/treatments')}
            >
              Explore Treatments
            </button>
          </div>

          {/* Metrics strip */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '28px', paddingTop: '36px', borderTop: '1px solid rgba(255,255,255,0.12)' }}>
            {[
              { num: '15', unit: '+', label: 'Years of specialist practice' },
              { num: '4', unit: '.9', label: 'Patient satisfaction rating' },
              { num: 'GDC', unit: '', label: 'Registered specialists' },
            ].map(({ num, unit, label }) => (
              <div key={label}>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '32px', lineHeight: 1, color: '#ffffff', letterSpacing: '-0.02em', marginBottom: '8px' }}>
                  {num}<span style={{ color: '#c0c4c9', fontWeight: 300 }}>{unit}</span>
                </div>
                <div style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 500, fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', lineHeight: 1.4 }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — photo shows through */}
        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute', top: '50%', right: '18px',
            transform: 'translateY(-50%) rotate(180deg)',
            writingMode: 'vertical-rl',
            fontFamily: "'Manrope', sans-serif", fontWeight: 500, fontSize: '10px',
            letterSpacing: '0.36em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.55)', mixBlendMode: 'difference',
          }}>
            Harborne · Birmingham · B17
          </div>

          <div style={{
            position: 'absolute', bottom: '48px', right: '48px',
            background: 'rgba(252,252,252,0.92)',
            backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(192,196,201,0.4)',
            padding: '22px 26px', maxWidth: '300px', borderRadius: '4px',
          }}>
            <div style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '10px', letterSpacing: '0.24em', textTransform: 'uppercase', color: 'rgba(24,24,27,0.55)', marginBottom: '10px' }}>
              The Practice
            </div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '17px', lineHeight: 1.35, color: '#18181b', letterSpacing: '-0.01em' }}>
              A calm, architectural environment designed around the patient experience.
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '14px', paddingTop: '14px', borderTop: '1px solid rgba(24,24,27,0.1)', fontFamily: "'Manrope', sans-serif", fontSize: '10px', color: 'rgba(24,24,27,0.55)', letterSpacing: '0.04em' }}>
              <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#c0c4c9', flexShrink: 0 }} />
              Reception · Treatment Suites · Consulting Rooms
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
