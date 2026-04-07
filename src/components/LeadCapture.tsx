const LeadCapture = () => (
  <section id="guia" className="lead" aria-labelledby="lead-title">
    <div className="container">
      <div className="lead-box">
        <div>
          <h2 className="section-title" id="lead-title">
            Guía gratuita: Rutas, temporadas y tips locales
          </h2>
          <p className="section-sub">
            Te enviaremos itinerarios sugeridos, mapas y recomendaciones para
            aprovechar al máximo tu viaje.
          </p>
          <form className="lead-form" action="/subscribe" method="post">
            <label className="sr-only" htmlFor="email">
              Correo electrónico
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Tu correo electrónico"
              required
              aria-required="true"
            />
            <button className="btn btn-primary" type="submit">
              Quiero mi guía
            </button>
          </form>
          <p className="section-sub" style={{ fontSize: ".9rem" }}>
            Al suscribirte aceptas nuestra #privacidadPolítica de Privacidad
          </p>
        </div>
        <div className="lead-visual" aria-hidden="true"></div>
      </div>
    </div>
  </section>
);
export default LeadCapture;
