import { useLanguage } from '../i18n/LanguageContext';
import { useLocalizedList } from '../i18n/useLocalizedList';
import { projects } from '../data/projects';
import T from './T';

export default function Projects() {
  const { t } = useLanguage();
  const list = useLocalizedList(projects, 'projects.items');

  return (
    <section id="projects">
      <h2><T>{t('projects.title')}</T></h2>
      <div className="grid">
        {list.map((project) => (
          <article key={project.id} className="card">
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