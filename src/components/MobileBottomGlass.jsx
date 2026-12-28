import { useEffect, useState } from 'react';

export default function MobileBottomGlass() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 600px)');
    const hero = document.querySelector('.hero');
    let frame = 0;

    const updateVisibility = () => {
      frame = 0;
      const threshold = hero ? hero.offsetHeight / 2 : 0;
      setActive(mobile.matches && window.scrollY > threshold);
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateVisibility);
    };

    updateVisibility();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    mobile.addEventListener('change', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      mobile.removeEventListener('change', scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="mobile-bottom-glass" data-active={active} aria-hidden="true" />;
}
