import { useRef } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useLocalizedList } from '../i18n/useLocalizedList';
import { certificates } from '../data/certificates';
import { useScrollReveal } from '../hooks/useScrollReveal';
import T from './T';

export default function Certificates() {
  const { t } = useLanguage();
  const list = useLocalizedList(certificates, 'certificate.items');
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section id="certificate" ref={sectionRef}>
      <h2 data-scroll-reveal><T>{t('certificate.title')}</T></h2>
      <div className="grid">
        {list.map((c, index) => (
          <article
            key={c.id}
            className="card"
            data-scroll-reveal
            style={{ '--reveal-delay': `${index * 90}ms` }}
          >
            <h3><T>{c.name}</T></h3>
            <p className="subheading">{c.issuer} · {c.year}</p>
            {c.url && (
              <div className="links">
                <a href={c.url} target="_blank" rel="noreferrer">
                  <T>{t('certificate.view')}</T>
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
