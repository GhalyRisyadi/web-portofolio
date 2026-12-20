import foto from '../assets/images/hero3.webp';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-stage" style={{ '--photo': `url("${foto}")` }}>
        {/* Lapisan 1: nama berisi penuh, paling belakang */}
        <h1 className="hero-name hero-name--fill" aria-label="Ghaly Risyadi">
          <span aria-hidden="true">Ghaly</span>
          <span aria-hidden="true">Risyadi</span>
        </h1>

        {/* Lapisan 2: foto */}
        <img className="hero-photo" src={foto} alt="Ghaly Risyadi" />

        {/* Lapisan 3: nama hanya garis tepi, hanya terlihat di atas siluet foto */}
        <div className="hero-name hero-name--outline" aria-hidden="true">
          <span>Ghaly</span>
          <span>Risyadi</span>
        </div>
      </div>
    </section>
  );
}