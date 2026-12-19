import { useLanguage } from '../i18n/LanguageContext';
import T from './T';

export default function Navbar() {
  const { lang, t, toggleLanguage } = useLanguage();

  return (
    <header className="navbar">
      <nav className="nav-panel">
        <a href="#projects">{t('nav.projects')}</a>
        <a href="#experience">{t('nav.experience')}</a>
        <a href="#education">{t('nav.education')}</a>
        <a href="#contact">{t('nav.contact')}</a>
      </nav>
      <button
      className="lang-btn"
      onClick={toggleLanguage}
      title={t('nav.switchTo')}
      aria-label={t('nav.switchTo')}
      >
        {lang.toUpperCase()}
      </button>
    </header>
  );
}