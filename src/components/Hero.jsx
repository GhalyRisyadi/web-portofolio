import { useRef } from 'react';
import foto from '../assets/images/hero.webp';

export default function Hero() {
  const photoRef = useRef(null);

  function handlePointerMove(event) {
    if (event.pointerType === 'touch') return;

    const stage = event.currentTarget;
    const rect = stage.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
  
    stage.style.setProperty('--magnet-x', `${x * 12}px`);         // efek jangkauan magnetic
    stage.style.setProperty('--magnet-y', `${y * 12}px`);         // efek jangkauan magnetic
    stage.style.setProperty('--magnet-rotate-x', `${y * 0}deg`);  // efek kemiringan foto
    stage.style.setProperty('--magnet-rotate-y', `${x * 0}deg`);  // efek kemiringan foto
  }

  function resetPhoto(event) {
    const stage = event.currentTarget;
    stage.style.removeProperty('--magnet-x');
    stage.style.removeProperty('--magnet-y');
    stage.style.removeProperty('--magnet-rotate-x');
    stage.style.removeProperty('--magnet-rotate-y');
  }

  return (
    <section className="hero">
      <div
        className="hero-stage"
        style={{ '--photo': `url("${foto}")` }}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPhoto}
      >
        {/* Lapisan 1: nama berisi penuh, paling belakang */}
        <h1 className="hero-name hero-name--fill" aria-label="Ghaly Risyadi">
          <span aria-hidden="true">Ghaly</span>
          <span aria-hidden="true">Risyadi</span>
        </h1>

        {/* Lapisan 2: foto */}
        <img ref={photoRef} className="hero-photo" src={foto} alt="Ghaly Risyadi" />

        {/* Lapisan 3: nama hanya garis tepi, hanya terlihat di atas siluet foto */}
        <div className="hero-name hero-name--outline" aria-hidden="true">
          <span>Ghaly</span>
          <span>Risyadi</span>
        </div>
      </div>
    </section>
  );
}
