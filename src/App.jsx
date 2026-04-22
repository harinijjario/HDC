import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import Home from './pages/Home';
import Treatments from './pages/Treatments';
import Team from './pages/Team';
import Journey from './pages/Journey';
import Practice from './pages/Practice';
import Contact from './pages/Contact';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { window.scrollTo({ top: 0 }); }, [pathname]);

  const headerTheme = pathname === '/team' ? 'dark' : 'light';
  const openBooking = () => setBookingOpen(true);

  return (
    <div>
      <Header theme={headerTheme} onBooking={openBooking} />

      <Routes>
        <Route path="/" element={<Home onBooking={openBooking} />} />
        <Route path="/treatments" element={<Treatments onBooking={openBooking} />} />
        <Route path="/team" element={<Team />} />
        <Route path="/journey" element={<Journey onBooking={openBooking} />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />

      {bookingOpen && <BookingModal onClose={() => setBookingOpen(false)} />}
    </div>
  );
}
