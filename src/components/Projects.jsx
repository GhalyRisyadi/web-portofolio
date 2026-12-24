import { useRef } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useLocalizedList } from '../i18n/useLocalizedList';
import { projects } from '../data/projects';
import { useScrollReveal } from '../hooks/useScrollReveal';
import T from './T';

export default function Projects() {
  const { t } = useLanguage();
  const list = useLocalizedList(projects, 'projects.items');
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section id="projects" ref={sectionRef}>
      <h2 data-scroll-reveal><T>{t('projects.title')}</T></h2>
      <div className="grid">
        {list.map((project, index) => (
          <article
            key={project.id}
            className="card"
            data-scroll-reveal
            style={{ '--reveal-delay': `${index * 90}ms` }}
          >
            <h3><T>{project.title}</T></h3>
            <p><T>{project.description}</T></p>
            <ul className="tags">
              {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            <div className="links">
              {project.links.map((link) => (
                <a key={link.type} href={link.url} target="_blank" rel="noreferrer">
                  <T>{t(`projects.links.${link.type}`)}</T>
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
