import { useLanguage } from '../i18n/LanguageContext';
import { useLocalizedList } from '../i18n/useLocalizedList';
import { projects } from '../data/projects';

export default function Projects() {
  const { t } = useLanguage();
  const list = useLocalizedList(projects, 'projects.items');

  return (
    <section id="projects">
      <h2>{t('projects.title')}</h2>
      <div className="grid">
        {list.map((project) => (
          <article key={project.id} className="card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul className="tags">
              {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            <div className="links">
              {project.links.map((link) => (
                <a key={link.type} href={link.url} target="_blank" rel="noreferrer">
                  {t(`projects.links.${link.type}`)}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}