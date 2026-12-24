import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import T from './T';

const NAV_ITEMS = [
  { key: 'timeline', href: '#timeline' },
  { key: 'projects', href: '#projects' },
  { key: 'certificate', href: '#certificate' },
  { key: 'contact', href: '#contact' }
];

function updateActiveGlowPosition(nav) {
  const label = nav?.querySelector('a[aria-current="location"] .nav-label');
  if (!nav || !label) return;

  const navRect = nav.getBoundingClientRect();
  const labelRect = label.getBoundingClientRect();
  const glowPadding = 10;

  nav.style.setProperty(
    '--nav-glow-left',
    `${labelRect.left - navRect.left - nav.clientLeft - glowPadding}px`
  );
  nav.style.setProperty('--nav-glow-width', `${labelRect.width + glowPadding * 2}px`);
}

export default function Navbar() {
  const { lang, t, tIn, toggleLanguage } = useLanguage();
  const other = lang === 'id' ? 'en' : 'id';
  const [activeSection, setActiveSection] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ href }) => document.getElementById(href.slice(1)))
      .filter(Boolean);
    let frame = 0;

    const updateActiveSection = () => {
      frame = 0;
      const trigger = window.innerHeight * 0.35;
      let active = null;
      let preceding = null;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= trigger) preceding = section.id;
        if (rect.top <= trigger && rect.bottom > trigger) active = section.id;
      });

      setActiveSection(active ?? preceding);
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return undefined;

    nav.dataset.glowVisible = 'false';
    if (!activeSection) return undefined;

    let frame = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => {
      updateActiveGlowPosition(nav);
      frame = window.requestAnimationFrame(() => {
        nav.dataset.glowVisible = 'true';
      });
    }, reduceMotion ? 0 : 450);

    return () => {
      window.clearTimeout(timer);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [activeSection, lang]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return undefined;

    const updatePosition = () => updateActiveGlowPosition(nav);
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, []);

  return (
    <header className="navbar">
      <nav className="nav-panel" ref={navRef}>
        {NAV_ITEMS.map(({ key, href }) => (
          <a
            key={key}
            href={href}
            aria-current={activeSection === href.slice(1) ? 'location' : undefined}
          >
            {/* data-sizer berisi teks bahasa lain; dipakai CSS untuk menjaga lebar tetap */}
            <span className="nav-label" data-sizer={tIn(other, `nav.${key}`)}>
              <span className="nav-text"><T>{t(`nav.${key}`)}</T></span>
            </span>
          </a>
        ))}
      </nav>
      <button
        className="lang-btn"
        onClick={toggleLanguage}
        title={t('nav.switchTo')}
        aria-label={t('nav.switchTo')}
      >
        {lang.toUpperCase()}
      </button>
    </header>
  );
}
