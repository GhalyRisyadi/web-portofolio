import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TimelineSection from './components/TimelineSection';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import BackToTop from './components/BackToTop';
import MobileMenu from './components/MobileMenu';
import PullToRefresh from './components/PullToRefresh';
import MobileBottomGlass from './components/MobileBottomGlass';

export default function App() {
  return (
    <>
      <div className="hero-bg" aria-hidden="true" />
      <Navbar />
      <MobileMenu />
      <main>
        <Hero />
        <TimelineSection />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      <BackToTop />
      <PullToRefresh />
      <MobileBottomGlass />
    </>
  );
}
