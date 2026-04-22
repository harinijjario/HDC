// TreatmentCard.jsx — Harborne Dental Collaborative (Monochromatic Modern)

const TREATMENT_PHOTOS = {
  aligners:  '../../assets/photo-patient-smile.jpg',
  braces:    '../../assets/photo-treatment-1.jpg',
  whitening: '../../assets/photo-patient-smile.jpg',
  implants:  '../../assets/photo-treatment-1.jpg',
  bonding:   '../../assets/photo-patient-child.jpg',
  hygiene:   '../../assets/photo-patient-child.jpg',
};

const TreatmentCard = ({ eyebrow, title, description, photo, onClick }) => {
  const [hovered, setHovered] = React.useState(false);
  const s = {
    card: {
      background: '#fcfcfc', borderRadius: '4px', overflow: 'hidden',
      border: '1px solid rgba(24,24,27,0.08)',
      boxShadow: hovered ? '0 12px 48px rgba(24,24,27,0.10)' : '0 2px 12px rgba(24,24,27,0.04)',
      cursor: 'pointer',
      transition: 'all 0.35s ease',
      transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
    },
    imgWrap: { height: '200px', position: 'relative', overflow: 'hidden', background: '#e8e8ea' },
    img: {
      width: '100%', height: '100%', objectFit: 'cover',
      transition: 'transform 0.6s ease',
      transform: hovered ? 'scale(1.05)' : 'scale(1)',
      filter: 'grayscale(30%)',
    },
    imgOverlay: {
      position: 'absolute', inset: 0,
      background: 'linear-gradient(180deg, rgba(24,24,27,0) 60%, rgba(24,24,27,0.15) 100%)',
    },
    body: { padding: '24px 26px 28px' },
    eyebrow: {
      fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '10px',
      letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(24,24,27,0.5)',
      marginBottom: '10px',
    },
    title: {
      fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '22px',
      color: '#18181b', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: '10px',
    },
    desc: {
      fontFamily: "'Manrope', sans-serif", fontSize: '13px', color: 'rgba(24,24,27,0.6)',
      lineHeight: 1.65, marginBottom: '18px',
    },
    link: {
      fontFamily: "'Manrope', sans-serif", fontSize: '11px', fontWeight: 600,
      letterSpacing: '0.16em', textTransform: 'uppercase',
      color: '#18181b', display: 'inline-flex', alignItems: 'center', gap: '8px',
      transition: 'gap 0.3s ease',
    },
    arrow: { transition: 'transform 0.3s ease', transform: hovered ? 'translateX(4px)' : 'translateX(0)' },
  };
  return (
    <div style={s.card} onClick={onClick}
         onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}>
      <div style={s.imgWrap}>
        <img src={photo} alt={title} style={s.img}/>
        <div style={s.imgOverlay}/>
      </div>
      <div style={s.body}>
        <div style={s.eyebrow}>{eyebrow}</div>
        <div style={s.title}>{title}</div>
        <div style={s.desc}>{description}</div>
        <div style={s.link}>Discover more <span style={s.arrow}>→</span></div>
      </div>
    </div>
  );
};

const TreatmentsSection = ({ onTreatmentClick }) => {
  const treatments = [
    { eyebrow: 'Orthodontics', title: 'Invisible Aligners', photo: TREATMENT_PHOTOS.aligners,
      description: 'Discreet, removable aligners designed around your lifestyle — no fixed braces required.' },
    { eyebrow: 'Orthodontics', title: 'Fixed Braces', photo: TREATMENT_PHOTOS.braces,
      description: 'Precision tooth movement with the reliability of fixed orthodontic appliances.' },
    { eyebrow: 'Aesthetic', title: 'Teeth Whitening', photo: TREATMENT_PHOTOS.whitening,
      description: 'Professional whitening tailored to achieve natural, long-lasting results.' },
    { eyebrow: 'Restorative', title: 'Dental Implants', photo: TREATMENT_PHOTOS.implants,
      description: 'Permanent, natural-looking tooth replacement carried out by our specialist team.' },
    { eyebrow: 'Aesthetic', title: 'Composite Bonding', photo: TREATMENT_PHOTOS.bonding,
      description: 'Minimally invasive smile enhancements using tooth-coloured composite resin.' },
    { eyebrow: 'Preventive', title: 'Hygiene & Maintenance', photo: TREATMENT_PHOTOS.hygiene,
      description: 'Thorough professional cleaning and personalised oral-health guidance.' },
  ];

  const s = {
    section: { background: '#fcfcfc', padding: '112px 48px' },
    inner: { maxWidth: '1280px', margin: '0 auto' },
    header: {
      display: 'grid', gridTemplateColumns: '1fr auto', gap: '48px',
      alignItems: 'end', marginBottom: '64px',
    },
    eyebrow: {
      fontFamily: "'Manrope', sans-serif", fontWeight: 600, fontSize: '11px',
      letterSpacing: '0.26em', textTransform: 'uppercase', color: 'rgba(24,24,27,0.5)',
      marginBottom: '18px',
    },
    heading: {
      fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: '52px',
      lineHeight: 1.05, letterSpacing: '-0.03em', color: '#18181b', margin: 0,
    },
    headingAccent: { color: '#c0c4c9', fontWeight: 300 },
    sub: {
      fontFamily: "'Manrope', sans-serif", fontSize: '14px',
      color: 'rgba(24,24,27,0.55)', lineHeight: 1.7, maxWidth: '340px',
    },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '28px' },
  };

  return (
    <section style={s.section}>
      <div style={s.inner}>
        <div style={s.header}>
          <div>
            <div style={s.eyebrow}>What We Offer</div>
            <h2 style={s.heading}>Our treatments<br/><span style={s.headingAccent}>& expertise.</span></h2>
          </div>
          <p style={s.sub}>Each treatment is planned and delivered by an experienced GDC-registered specialist, with your long-term wellbeing at the centre of every decision.</p>
        </div>
        <div style={s.grid}>
          {treatments.map((t,i) => <TreatmentCard key={i} {...t} onClick={()=>onTreatmentClick && onTreatmentClick(t)} />)}
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { TreatmentCard, TreatmentsSection });
