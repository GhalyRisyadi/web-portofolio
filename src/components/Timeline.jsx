import {uselanguage} from '../i18n/LanguageContext';

export default function Timeline({id, title, items}) {
  const { t } = useLanguage();

  return (
    <section id={id}>
      <h2>{title}</h2>
      <ol className="timeline">
        {items.map((item) => (
          <li key={item.id} className="timeline-item">
            <span className="period">
              {item.start} – {item.end ?? t('common.present')}
            </span>
            <h3>{item.heading}</h3>
            <p className="subheading">{item.subheading}</p>
            {item.bullets && (
              <ul>
                {item.bullets.map((text) => <li key={text}>{text}</li>)}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}