import { useLanguage } from '../i18n/LanguageContext';
import { useLocalizedList } from '../i18n/useLocalizedList';
import { experience } from '../data/experience';
import Timeline from './Timeline';

export default function Experience() {
  const { t } = useLanguage();
  const list = useLocalizedList(experience, 'experience.items');

  const items = list.map((e) => ({
    id: e.id,
    heading: e.role,
    subheading: e.organization,
    start: e.start,
    end: e.end,
    bullets: e.description
  }));

  return <Timeline id="experience" title={t('experience.title')} items={items} />;
}