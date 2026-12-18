import { useLanguage } from '../i18n/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact">
      <h2>{t('contact.title')}</h2>
      <p>{t('contact.text')}</p>
      <a href="mailto:ghiyar88@gmail.com">ghiyar88@gmail.com</a>
    </section>
  );
}