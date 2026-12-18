import { useLanguage } from '../i18n/LanguageContext';
import { useLocalizedList } from '../i18n/useLocalizedList';
import { education } from '../data/education';
import Timeline from './Timeline';

export default function Education() {
  const { t } = useLanguage();
  const list = useLocalizedList(education, 'education.items');

  const items = list.map((e) => ({
    id: e.id,
    heading: e.degree,
    subheading: e.institution,
    start: e.start,
    end: e.end,
    bullets: e.description
  }));

  return <Timeline id="education" title={t('education.title')} items={items} />;
}