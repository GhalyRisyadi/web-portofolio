import { useLanguage } from '../i18n/LanguageContext';

// Membungkus teks terjemahan. Saat bahasa diganti, setiap huruf dianimasikan.
// Saat halaman pertama dibuka (belum pernah ganti bahasa), teks tampil biasa.
export default function T({ children }) {
  const { switchCount } = useLanguage();

  if (switchCount === 0 || typeof children !== 'string') return children;

  const words = children.split(' ');
  // Batasi total durasi gelombang agar paragraf panjang tidak terasa lambat
  const step = Math.min(30, 700 / children.length);
  let index = 0;

  return (
    <span key={switchCount} className="t-anim" style={{ '--step': step }}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={w}>
            {w > 0 && ' '}
            <span className="t-word">
              {[...word].map((char, c) => (
                <span key={c} className="t-char" style={{ '--i': index++ }}>
                  {char}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}