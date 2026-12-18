import { useLanguage } from '../i18n/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="hero">
      <p>{t('hero.greeting')}</p>
      <h1>Ghaly Risyadi</h1>
      <h2>{t('hero.role')}</h2>
      <p>{t('hero.tagline')}</p>
      <a className="button" href="#projects">{t('hero.cta')}</a>
    </section>
  );
}