import { useLanguage } from '../i18n/LanguageContext';
import T from './T';

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact">
      <h2><T>{t('contact.title')}</T></h2>
      <p><T>{t('contact.text')}</T></p>
      <a href="mailto:ghiyar88@gmail.com">{t('contact.email')}</a>
    </section>
  );
}