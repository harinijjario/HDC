import { useState } from 'react';
import photoSmile from '../assets/photo-patient-smile.jpg';
import photoChild from '../assets/photo-patient-child.jpg';
import photoTreatment1 from '../assets/photo-treatment-1.jpg';

const TREATMENTS = [
  { eyebrow: 'Orthodontics', title: 'Invisible Aligners', photo: photoSmile,
    description: 'Discreet, removable aligners designed around your lifestyle — no fixed braces required.' },
  { eyebrow: 'Orthodontics', title: 'Fixed Braces', photo: photoTreatment1,
    description: 'Precision tooth movement with the reliability of fixed orthodontic appliances.' },
  { eyebrow: 'Aesthetic', title: 'Teeth Whitening', photo: photoSmile,
    description: 'Professional whitening tailored to achieve natural, long-lasting results.' },
  { eyebrow: 'Restorative', title: 'Dental Implants', photo: photoTreatment1,
    description: 'Permanent, natural-looking tooth replacement carried out by our specialist team.' },
  { eyebrow: 'Aesthetic', title: 'Composite Bonding', photo: photoChild,
    description: 'Minimally invasive smile enhancements using tooth-coloured composite resin.' },
  { eyebrow: 'Preventive', title: 'Hygiene & Maintenance', photo: photoChild,
    description: 'Thorough professional cleaning and personalised oral-health guidance.' },
];

function TreatmentCard({ eyebrow, title, description, photo, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fcfcfc', borderRadius: '4px', overflow: 'hidden',
        border: '1px solid rgba(24,24,27,0.08)',
        boxShadow: hovered ? '0 12px 48px rgba(24,24,27,0.10)' : '0 2px 12px rgba(24,24,27,0.04)',
        cursor: 'pointer',
        transition: 'all 0.35s ease',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
      }}
    >
      <div style={{ height: '200px', position: 'relative', overflow: 'hidden', background: '#e8e8ea' }}>
        <img
          src={photo} alt={title}
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transition: 'transform 0.6s ease',
            transform: hovered ? 'scale(1.05)' : 'scale(1)',
            filter: 'grayscale(30%)',
          }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(24,24,27,0) 60%, rgba(24,24,27,0.15) 100%)' }} />
      </div>
      <div style={{ padding: '24px 26px 28px' }}>
        <div style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(24,24,27,0.5)', marginBottom: '10px' }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '22px', color: '#18181b', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: '10px' }}>
          {title}
        </div>
        <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '13px', color: 'rgba(24,24,27,0.6)', lineHeight: 1.65, marginBottom: '18px' }}>
          {description}
        </div>
        <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '11px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#18181b', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          Discover more
          <span style={{ transition: 'transform 0.3s ease', transform: hovered ? 'translateX(4px)' : 'translateX(0)' }}>→</span>
        </div>
      </div>
    </div>
  );
}

export default function TreatmentsSection({ showHeader = true, onTreatmentClick }) {
  return (
    <section style={{ background: '#fcfcfc', padding: '112px 48px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {showHeader && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '48px', alignItems: 'end', marginBottom: '64px' }}>
            <div>
              <div style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '11px', letterSpacing: '0.26em', textTransform: 'uppercase', color: 'rgba(24,24,27,0.5)', marginBottom: '18px' }}>
                What We Offer
              </div>
              <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '52px', lineHeight: 1.05, letterSpacing: '-0.03em', color: '#18181b', margin: 0 }}>
                Our treatments<br />
                <span style={{ color: '#c0c4c9', fontWeight: 300 }}>& expertise.</span>
              </h2>
            </div>
            <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: '14px', color: 'rgba(24,24,27,0.55)', lineHeight: 1.7, maxWidth: '340px' }}>
              Each treatment is planned and delivered by an experienced GDC-registered specialist, with your long-term wellbeing at the centre of every decision.
            </p>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '28px' }}>
          {TREATMENTS.map((t, i) => (
            <TreatmentCard key={i} {...t} onClick={() => onTreatmentClick && onTreatmentClick(t)} />
          ))}
        </div>
      </div>
    </section>
  );
}
