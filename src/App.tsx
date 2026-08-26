import { Navbar, Footer, MobileBottomBar } from './components/Navigation';
import { Hero, TrustStrip } from './components/HeroSection';
import { About, DoctorProfile, ChildrenDentistry } from './components/AboutSection';
import { Treatments, RootCanalFocus, PatientFriendly } from './components/ServicesSection';
import { WhyChooseUs, Reviews, PatientJourney } from './components/SocialSection';
import { Gallery, Location, AppointmentForm, FinalCTA } from './components/ContactSection';

export default function App() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <main>
        <div id="home"><Hero /></div>
        <TrustStrip />
        <div id="about"><About /></div>
        <DoctorProfile />
        <div id="children"><ChildrenDentistry /></div>
        <div id="treatments"><Treatments /></div>
        <RootCanalFocus />
        <PatientFriendly />
        <WhyChooseUs />
        <div id="reviews"><Reviews /></div>
        <PatientJourney />
        <Gallery />
        <div id="contact"><Location /></div>
        <AppointmentForm />
        <FinalCTA />
      </main>
      <Footer />
      <MobileBottomBar />
    </div>
  );
}
