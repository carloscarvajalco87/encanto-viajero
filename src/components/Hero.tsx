const Hero = () => {
  return (
    <section className="hero" role="banner" aria-label="Portada visual">
      <div className="container hero-inner">
        <div className="container">
          <span className="badge">✨ Turismo auténtico y sostenible</span>
          <h1>Descubre las maravillas de Colombia con Encanto Viajero</h1>
          <p>
            Vive experiencias reales con guías locales en Guatapé, Doradal, Isla
            Barú, Coveñas y más.
          </p>
          <div className="hero-cta">
            <a href="#experiencias" className="btn btn-primary">
              Explorar experiencias
            </a>
            <a href="#plan" className="btn btn-secondary">
              Planear mi viaje
            </a>
          </div>
          <div className="trust" aria-label="Sello de confianza">
            <span>⭐ 4.9/5 de viajeros</span> • <span>🔒 Pago seguro</span> •{" "}
            <span>🧭 Guías locales</span>
          </div>
        </div>
        <figure className="hero-media">
          <img
            src="https://aventurecolombia.com/wp-content/uploads/2021/03/Desert-de-Tatacoa-%C2%A9-tristan-quevilly.jpg"
            alt="Desierto de la Tatacoa, Colombia"
          />
          <figcaption className="media-badge">Villavieja • Huila</figcaption>
        </figure>
      </div>
    </section>
  );
};
export default Hero;
