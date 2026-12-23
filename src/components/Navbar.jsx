import { useLanguage } from '../i18n/LanguageContext';
import T from './T';

const NAV_ITEMS = [
  { key: 'timeline', href: '#timeline' },
  { key: 'projects', href: '#projects' },
  { key: 'certificate', href: '#certificate' },
  { key: 'contact', href: '#contact' }
];

export default function Navbar() {
  const { lang, t, tIn, toggleLanguage } = useLanguage();
  const other = lang === 'id' ? 'en' : 'id';

  return (
    <header className="navbar">
      <nav className="nav-panel">
        {NAV_ITEMS.map(({ key, href }) => (
          <a key={key} href={href}>
            {/* data-sizer berisi teks bahasa lain; dipakai CSS untuk menjaga lebar tetap */}
            <span className="nav-label" data-sizer={tIn(other, `nav.${key}`)}>
              <span className="nav-text"><T>{t(`nav.${key}`)}</T></span>
            </span>
          </a>
        ))}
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