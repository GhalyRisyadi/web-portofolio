import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { NAV_ITEMS } from '../data/navItems';
import T from './T';

// Section yang sedang terlihat; dihitung sekali saat menu dibuka
function currentSectionId() {
  const trigger = window.innerHeight * 0.35;
  let active = null;
  NAV_ITEMS.forEach(({ href }) => {
    const el = document.getElementById(href.slice(1));
    if (!el) return;
    const { top, bottom } = el.getBoundingClientRect();
    if (top <= trigger && bottom > trigger) active = el.id;
  });
  return active;
}

export default function MobileMenu() {
  const { lang, t, toggleLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const fabRef = useRef(null);

  const toggle = () => {
    if (!open) setActiveId(currentSectionId());
    setOpen((value) => !value);
  };
  const close = () => setOpen(false);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return undefined;

    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        fabRef.current?.focus();
      }
    };
    // Kalau layar diputar atau dilebarkan sampai tampilan desktop, tutup menunya
    const desktop = window.matchMedia('(min-width: 601px)');
    const onChange = (event) => { if (event.matches) setOpen(false); };

    window.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onChange);
    return () => {
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onChange);
      document.documentElement.classList.remove('menu-open');
    };
  }, [open]);

  const total = NAV_ITEMS.length;

  return (
    <div className="mobile-menu" data-open={open}>
      <div className="mobile-menu__backdrop" onClick={close} aria-hidden="true" />

      <nav id="mobile-menu-list" className="mobile-menu__list" aria-label={t('nav.menu')}>
        <ul>
          {NAV_ITEMS.map(({ key, href }, index) => (
            <li key={key} style={{ '--i': total - index }}>
              <a
                className="menu-pill"
                href={href}
                onClick={close}
                aria-current={activeId === href.slice(1) ? 'location' : undefined}
              >
                <T>{t(`nav.${key}`)}</T>
              </a>
            </li>
          ))}
          <li style={{ '--i': 0 }}>
            <button
              type="button"
              className="menu-pill menu-pill--lang"
              onClick={toggleLanguage}
              aria-label={t('nav.switchTo')}
            >
              {lang.toUpperCase()}
            </button>
          </li>
        </ul>
      </nav>

      <button
        ref={fabRef}
        type="button"
        className="mobile-menu__fab"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="mobile-menu-list"
        aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
      >
        <span className="fab-icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
    </div>
  );
}