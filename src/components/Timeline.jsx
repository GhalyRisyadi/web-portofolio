import {useLanguage} from '../i18n/LanguageContext';
import T from './T';

export default function Timeline({id, title, items}) {
  const { t } = useLanguage();

  return (
    <section id={id}>
      <h2><T>{title}</T></h2>
      <ol className="timeline">
        {items.map((item) => (
          <li key={item.id} className="timeline-item">
            <span className="period">
              {item.start} – {item.end ?? <T>{t('common.present')}</T>}
            </span>
            <h3><T>{item.heading}</T></h3>
            <p className="subheading"><T>{item.subheading}</T></p>
            {item.bullets && (
              <ul>
                {item.bullets.map((text) => <li key={text}><T>{text}</T></li>)}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}