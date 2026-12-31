import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LanguageProvider } from './i18n/LanguageContext';
import App from './App';
import heroPhoto from './assets/images/hero.webp';
import '@fontsource-variable/inter';
import '@fontsource/anton-sc';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>
);

// ----- Layar loading: tampil sampai font dan foto hero siap -----
const MIN_MS = 600;    // tampil minimal, supaya tidak berkedip saat koneksi cepat
const MAX_MS = 8000;   // batas tunggu, kalau koneksi sangat lambat

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));


// decode() menunggu foto selesai diunduh dan diolah, jadi tidak muncul setengah-setengah
const isMobile = window.matchMedia('(max-width: 600px)').matches;
const loadPhoto = () => {
  if (isMobile) return Promise.resolve();
  const img = new Image();
  img.src = heroPhoto;
  return img.decode().catch(() => {});
};
const loadFont = () => (
  isMobile
    ? document.fonts.load('1em "Anton SC"', 'GHALYRISYADI')
    : document.fonts.load('800 1em "Inter Hero"')
).catch(() => {});

Promise.race([
  Promise.all([loadPhoto(), loadFont(), wait(MIN_MS)]),
  wait(MAX_MS)
]).then(() => {
  // Dua frame supaya React sudah selesai menggambar hero
  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.documentElement.classList.add('is-loaded');
    const boot = document.getElementById('boot');
    if (boot) {
      boot.classList.add('is-hidden');
      setTimeout(() => boot.remove(), 800);
    }
  }));
});