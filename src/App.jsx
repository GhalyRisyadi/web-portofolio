import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TimelineSection from './components/TimelineSection';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import BackToTop from './components/BackToTop';

export default function App() {
  return (
    <>
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-fog" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <TimelineSection />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      <BackToTop />
    </>
  );
}
