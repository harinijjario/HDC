import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import TreatmentsSection from '../components/TreatmentsSection';
import QuoteBand from '../components/QuoteBand';
import PatientJourney from '../components/PatientJourney';
import TeamSection from '../components/TeamSection';

export default function Home({ onBooking }) {
  const navigate = useNavigate();
  return (
    <>
      <Hero onBooking={onBooking} />
      <TreatmentsSection onTreatmentClick={() => navigate('/treatments')} />
      <QuoteBand onBooking={onBooking} />
      <PatientJourney />
      <TeamSection />
    </>
  );
}
