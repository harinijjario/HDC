import { useState } from 'react';
import photoSmile from '../assets/photo-patient-smile.jpg';
import photoChild from '../assets/photo-patient-child.jpg';
import photoTreatment1 from '../assets/photo-treatment-1.jpg';

const TEAM = [
  { name: 'Dr. Amara Osei', title: 'Principal Orthodontist · BDS, MOrth RCS', photo: photoSmile,
    bio: 'With over 15 years of specialist orthodontic practice, Dr. Osei leads our clinical team with a focus on precision and patient-centred care.' },
  { name: 'Dr. James Whitmore', title: 'Specialist in Prosthodontics · BDS, MClinDent', photo: photoTreatment1,
    bio: 'A distinguished restorative specialist, Dr. Whitmore brings meticulous attention to aesthetic and functional outcomes in complex cases.' },
  { name: 'Dr. Priya Nair', title: 'Aesthetic Dentist · BDS, MJDF', photo: photoChild,
    bio: 'Dr. Nair specialises in minimally invasive aesthetic procedures, combining an artistic sensibility with clinical rigour.' },
];

function TeamMember({ name, title, bio, photo }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{ display: 'flex', flexDirection: 'column' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ borderRadius: '4px', overflow: 'hidden', marginBottom: '22px', aspectRatio: '3/4', background: '#2a2a2e', position: 'relative' }}>
        <img
          src={photo} alt={name}
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transition: 'transform 0.6s ease, filter 0.6s ease',
            transform: hovered ? 'scale(1.03)' : 'scale(1)',
            filter: hovered ? 'grayscale(0%)' : 'grayscale(100%)',
          }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(24,24,27,0) 60%, rgba(24,24,27,0.25) 100%)' }} />
      </div>
      <div style={{ width: hovered ? '44px' : '28px', height: '1px', background: '#c0c4c9', marginBottom: '14px', transition: 'width 0.3s ease' }} />
      <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '22px', color: '#ffffff', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '6px' }}>
        {name}
      </div>
      <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '10px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c0c4c9', marginBottom: '14px' }}>
        {title}
      </div>
      <div style={{ fontFamily: "'Manrope', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.65 }}>
        {bio}
      </div>
    </div>
  );
}

export default function TeamSection({ showHeader = true }) {
  return (
    <section style={{ background: '#18181b', padding: '112px 48px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {showHeader && (
          <div style={{ marginBottom: '64px', maxWidth: '680px' }}>
            <div style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '11px', letterSpacing: '0.26em', textTransform: 'uppercase', color: '#c0c4c9', marginBottom: '18px' }}>
              The People Behind Your Care
            </div>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '52px', lineHeight: 1.05, letterSpacing: '-0.03em', color: '#ffffff', margin: '0 0 20px' }}>
              Meet our <span style={{ color: '#c0c4c9', fontWeight: 300 }}>specialists.</span>
            </h2>
            <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.75, maxWidth: '520px' }}>
              Our team are registered specialists with the General Dental Council, each bringing deep sub-specialty expertise to every patient they treat.
            </p>
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
          {TEAM.map((m, i) => <TeamMember key={i} {...m} />)}
        </div>
      </div>
    </section>
  );
}
