const Explorer = () => (
  <section id="explora" aria-labelledby="map-title">
    <div className="container">
      <h2 className="section-title" id="map-title">
        Explora Colombia a tu ritmo
      </h2>
      <p className="section-sub">
        Selecciona regiones y descubre la mejor época para visitar.
      </p>

      <div className="map" role="group" aria-label="Explorador visual">
        <div className="map-head">
          <div className="badge">🗺️ Vista interactiva (próximamente)</div>
          <div className="legend">
            <span className="chip">Caribe</span>
            <span className="chip">Andes</span>
            <span className="chip">Pacífico</span>
            <span className="chip">Amazonia</span>
          </div>
        </div>
        <div className="map-media">
          <img
            src="https://images.pexels.com/photos/19655623/pexels-photo-19655623/free-photo-of-summer-landscape-with-the-rock-of-guatape.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Paisaje colombiano con lagos y montañas"
            loading="lazy"
            />
        </div>
      </div>
    </div>
  </section>
);
export default Explorer;
