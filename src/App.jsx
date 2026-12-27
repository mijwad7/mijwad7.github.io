import { Implementation, Research } from './components/Implementation';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CurrentFocus from './components/CurrentFocus';
import JourneyTimeline from './components/JourneyTimeline';
import Experience from './components/Experience';
import ProductionSystems from './components/ProductionSystems';
import PersonalProjects from './components/PersonalProjects';
import EarlierProjects from './components/EarlierProjects';
import TechStack from './components/TechStack';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgressTimeline from './components/ScrollProgressTimeline';

import { useMode } from './context/ModeContext';

export default function App() {
  const { mode } = useMode();
  const isResume = mode === 'resume';

  return (
    <div className="min-h-screen bg-surface text-white">
      <Navbar />
      {!isResume && <ScrollProgressTimeline />}

      <main>
        <Hero />

        <div className="section-divider mx-8 sm:mx-16 lg:mx-32" aria-hidden="true" />
        <CurrentFocus />

        {!isResume && (
          <>
            <div className="section-divider mx-8 sm:mx-16 lg:mx-32" aria-hidden="true" />
            <JourneyTimeline />
          </>
        )}

        <div className="section-divider mx-8 sm:mx-16 lg:mx-32" aria-hidden="true" />
        <Experience />
        <Implementation />

        <div className="section-divider mx-8 sm:mx-16 lg:mx-32" aria-hidden="true" />
        <ProductionSystems />

        <div className="section-divider mx-8 sm:mx-16 lg:mx-32" aria-hidden="true" />
        <PersonalProjects />

        {!isResume && (
          <>
            <div className="section-divider mx-8 sm:mx-16 lg:mx-32" aria-hidden="true" />
            <EarlierProjects />
          </>
        )}

        <div className="section-divider mx-8 sm:mx-16 lg:mx-32" aria-hidden="true" />
        <TechStack />
        <Research />

        <div className="section-divider mx-8 sm:mx-16 lg:mx-32" aria-hidden="true" />
        <Education />

        <div className="section-divider mx-8 sm:mx-16 lg:mx-32" aria-hidden="true" />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
