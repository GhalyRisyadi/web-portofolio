import { useEffect, useRef } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import T from './T';

// Timeline yang "tergambar" saat halaman digulir (ide dari komponen scroll-timeline 21st.dev).
// items: [{ id, type, heading, subheading, start, end, bullets }]
export default function Timeline({ id, title, items }) {
  const { t, lang } = useLanguage();
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const entries = [...list.querySelectorAll('.tl-item')];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const vh = window.innerHeight;
      // Garis pemicu berada di 65% tinggi layar; garis merah tergambar sampai di sana
      const trigger = vh * 0.65;
      // Kalau seluruh daftar sudah terlihat di layar, langsung tampil lengkap
      const allVisible = rect.bottom <= vh * 0.92;
      const reach = reduceMotion || allVisible
        ? rect.height
        : Math.max(0, Math.min(rect.height, trigger - rect.top));

      list.style.setProperty('--tl-progress', `${reach}px`);
      entries.forEach((el) => {
        // Item aktif saat garis sudah mencapai titiknya
        el.dataset.active = reach >= el.offsetTop + 8 ? 'true' : 'false';
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(list);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items.length, lang]);

  return (
    <section id={id}>
      <h2><T>{title}</T></h2>
      <ol className="tl-list" ref={listRef}>
        {items.map((item, index) => (
          <li
            key={item.id}
            className="tl-item"
            data-side={index % 2 === 0 ? 'left' : 'right'}
          >
            <span className="tl-dot" aria-hidden="true" />
            <div className="tl-card">
              <div className="tl-meta">
                <span className="tl-date">
                  {item.start} – {item.end ?? <T>{t('common.present')}</T>}
                </span>
                {item.type && (
                  <span className="badge"><T>{t(`timeline.types.${item.type}`)}</T></span>
                )}
              </div>
              <h3><T>{item.heading}</T></h3>
              <p className="subheading"><T>{item.subheading}</T></p>
              {item.bullets && (
                <ul>
                  {item.bullets.map((text) => <li key={text}><T>{text}</T></li>)}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}