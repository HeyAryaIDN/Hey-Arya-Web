import { useEffect, useRef } from 'react';
import { useStaticReveals } from './animations/useStaticReveals';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { CustomCursor } from './components/CustomCursor';
import { GearMenu } from './components/GearMenu';
import { Navbar } from './components/Navbar';
import { SECTION_IDS } from './data/site';
import { useActiveSection } from './hooks/useActiveSection';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { Home } from './sections/Home';
import { Portfolio } from './sections/Portfolio';
import { scrollToHashOnLoad } from './utils/scroll';

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS);
  const revealRef = useRef(null);

  useStaticReveals(revealRef);
  // Deep links such as /#portfolio land on the right section after mount.
  useEffect(() => scrollToHashOnLoad(), []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <AmbientBackdrop />
      <CustomCursor />

      <Navbar activeSection={activeSection} />

      <div ref={revealRef}>
        <main id="main-content" tabIndex={-1}>
          <Home />
          <About />
          <Portfolio />
          <Contact />
        </main>
        <Footer />
        <GearMenu activeSection={activeSection} />
      </div>
    </>
  );
}
