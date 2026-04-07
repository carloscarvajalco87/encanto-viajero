const testimonials = [
  {
    name: "María",
    country: "Chile",
    text: "La organización fue impecable y los lugares, espectaculares. ¡Repetimos sin dudar!",
  },
  {
    name: "Jorge",
    country: "México",
    text: "Guías atentos, rutas responsables y gastronomía local deliciosa.",
  },
  {
    name: "Lucía",
    country: "España",
    text: "Nos encantó el enfoque sostenible. Fue un viaje consciente y seguro.",
  },
];

const Testimonials = () => (
  <section id="testimonios" aria-labelledby="test-title">
    <div className="container">
      <h2 className="section-title" id="test-title">
        Lo que dicen nuestros viajeros
      </h2>
      <p className="section-sub">
        Historias reales que inspiran el próximo viaje.
      </p>
      <div className="slider" role="list">
        {testimonials.map((t) => (
          <article className="slide" role="listitem" key={t.name}>
            <div className="stars" aria-label="5 estrellas">
              ★★★★★
            </div>
            <p>“{t.text}”</p>
            <div className="reviewer">
              <div className="avatar" aria-hidden="true"></div>
              <div>
                <strong>{t.name}</strong> • {t.country}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
export default Testimonials;
