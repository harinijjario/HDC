// TeamSection.jsx — Harborne Dental Collaborative (Monochromatic Modern)

const TeamMember = ({ name, title, bio, photo }) => {
  const [hovered, setHovered] = React.useState(false);
  const s = {
    card: { display: 'flex', flexDirection: 'column' },
    imgWrap: {
      borderRadius: '4px', overflow: 'hidden', marginBottom: '22px',
      aspectRatio: '3/4', background: '#2a2a2e', position: 'relative',
    },
    img: {
      width: '100%', height: '100%', objectFit: 'cover',
      transition: 'transform 0.6s ease, filter 0.6s ease',
      transform: hovered ? 'scale(1.03)' : 'scale(1)',
      filter: hovered ? 'grayscale(0%)' : 'grayscale(100%)',
    },
    imgOverlay: {
      position: 'absolute', inset: 0,
      background: 'linear-gradient(180deg, rgba(24,24,27,0) 60%, rgba(24,24,27,0.25) 100%)',
    },
    accentBar: {
      width: hovered ? '44px' : '28px', height: '1px', background: '#c0c4c9',
      marginBottom: '14px', transition: 'width 0.3s ease',
    },
    name: {
      fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '22px',
      color: '#ffffff', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '6px',
    },
    title: {
      fontFamily: "'Manrope', sans-serif", fontSize: '10px', fontWeight: 600,
      letterSpacing: '0.2em', textTransform: 'uppercase', color: '#c0c4c9',
      marginBottom: '14px',
    },
    bio: {
      fontFamily: "'Manrope', sans-serif", fontSize: '13px',
      color: 'rgba(255,255,255,0.55)', lineHeight: 1.65,
    },
  };
  return (
    <div style={s.card} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}>
      <div style={s.imgWrap}>
        <img src={photo} alt={name} style={s.img}/>
        <div style={s.imgOverlay}/>
      </div>
      <div style={s.accentBar}/>
      <div style={s.name}>{name}</div>
      <div style={s.title}>{title}</div>
      <div style={s.bio}>{bio}</div>
    </div>
  );
};

const TeamSection = () => {
  const team = [
    { name: 'Dr. Amara Osei',     title: 'Principal Orthodontist · BDS, MOrth RCS',
      photo: '../../assets/photo-patient-smile.jpg',
      bio: 'With over 15 years of specialist orthodontic practice, Dr. Osei leads our clinical team with a focus on precision and patient-centred care.' },
    { name: 'Dr. James Whitmore', title: 'Specialist in Prosthodontics · BDS, MClinDent',
      photo: '../../assets/photo-treatment-1.jpg',
      bio: 'A distinguished restorative specialist, Dr. Whitmore brings meticulous attention to aesthetic and functional outcomes in complex cases.' },
    { name: 'Dr. Priya Nair',     title: 'Aesthetic Dentist · BDS, MJDF',
      photo: '../../assets/photo-patient-child.jpg',
      bio: 'Dr. Nair specialises in minimally invasive aesthetic procedures, combining an artistic sensibility with clinical rigour.' },
  ];

  const s = {
    section: { background: '#18181b', padding: '112px 48px' },
    inner: { maxWidth: '1280px', margin: '0 auto' },
    header: { marginBottom: '64px', maxWidth: '680px' },
    eyebrow: {
      fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '11px',
      letterSpacing: '0.26em', textTransform: 'uppercase', color: '#c0c4c9',
      marginBottom: '18px',
    },
    heading: {
      fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '52px',
      lineHeight: 1.05, letterSpacing: '-0.03em', color: '#ffffff', margin: '0 0 20px',
    },
    headingAccent: { color: '#c0c4c9', fontWeight: 300 },
    sub: {
      fontFamily: "'Manrope', sans-serif", fontSize: '14px',
      color: 'rgba(255,255,255,0.55)', lineHeight: 1.75, maxWidth: '520px',
    },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' },
  };

  return (
    <section style={s.section}>
      <div style={s.inner}>
        <div style={s.header}>
          <div style={s.eyebrow}>The People Behind Your Care</div>
          <h2 style={s.heading}>Meet our <span style={s.headingAccent}>specialists.</span></h2>
          <p style={s.sub}>Our team are registered specialists with the General Dental Council, each bringing deep sub-specialty expertise to every patient they treat.</p>
        </div>
        <div style={s.grid}>
          {team.map((m,i) => <TeamMember key={i} {...m} />)}
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { TeamMember, TeamSection });
