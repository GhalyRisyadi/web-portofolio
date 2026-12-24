import { useEffect } from 'react';

export function useScrollReveal(containerRef) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const targets = container.querySelectorAll('[data-scroll-reveal]');
    const revealAll = () => {
      targets.forEach((target) => {
        target.dataset.revealed = 'true';
      });
    };

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      revealAll();
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.dataset.revealed = 'true';
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px',
    });

    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, [containerRef]);
}
