import { useLanguage } from '../i18n/LanguageContext';
import { useLocalizedList } from '../i18n/useLocalizedList';
import { experience } from '../data/experience';
import { education } from '../data/education';
import Timeline from './Timeline';

// Yang masih berlangsung tampil paling atas, lalu yang paling baru selesai
const newestFirst = (a, b) => (b.end ?? 9999) - (a.end ?? 9999) || b.start - a.start;

export default function TimelineSection() {
  const { t } = useLanguage();
  const work = useLocalizedList(experience, 'experience.items');
  const study = useLocalizedList(education, 'education.items');

  const items = [
    ...work.map((e) => ({
      id: e.id, type: 'work',
      heading: e.role, subheading: e.organization,
      start: e.start, end: e.end, bullets: e.description
    })),
    ...study.map((e) => ({
      id: e.id, type: 'education',
      heading: e.degree, subheading: e.institution,
      start: e.start, end: e.end, bullets: e.description
    }))
  ].sort(newestFirst);

  return <Timeline id="timeline" title={t('timeline.title')} items={items} />;
}