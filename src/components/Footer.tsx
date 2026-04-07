import logo from '../assets/encanto.viajero-1.png'
import VisitCounter from './VisitCounter'

const Footer = () => (
  <footer id="contacto">
    <div className="container">
      <div className="foot">
        <div>
          <a className="brand" href="#">
              <img
                className="brand-logo"
                src={logo}
                width="40"
                height="40"
                alt="Logotipo Encanto Viajero"
              />
              <span className="brand-name">Encanto Viajero</span>
            </a>
          <p className="foot-text">Turismo auténtico y sostenible en Colombia. Conecta con la naturaleza, apoya comunidades locales y viaja seguro.</p>
        </div>
        <div>
          <h4>Compañía</h4>
          <ul className="foot-links">
            <li><a href="#por-que-nosotros">Sobre nosotros</a></li>
            <li><a href="#testimonios">Opiniones</a></li>
            <li><a href="#explora">Explora</a></li>
          </ul>
        </div>
        <div>
          <h4>Soporte</h4>
          <ul className="foot-links">
              <li><a href="#faq">Preguntas frecuentes</a></li>
              <li><a href="#privacidad">Privacidad</a></li>
              <li><a href="#terminos">Términos</a></li>
            </ul>
        </div>
        <div>
          <h4>Contacto</h4>
          <ul className="foot-links">
            <li>
                <a href="mailto:info@encantoviajero.com"
                  >info@encantoviajero.com</a>
              </li>
              <li><a href="tel:+573018587283">+57 301 858 7283</a></li>
              <li>
                <a href="https://www.instagram.com/encanto.viajero/" target="_blank" rel="noopener">Instagram</a>
              </li>
          </ul>
        </div>
        <div>
          <h4>Visitas del sitio</h4>
          <ul className="foot-links">
            <VisitCounter/>
          </ul>
        </div>
      </div>

      <details className="credits">
        <summary>Créditos de imágenes</summary>
        <ul>
          <li>Guatapé (hero / explorer): Pexels — vistas del embalse Peñol‑Guatapé. [1](https://www.pexels.com/photo/aerial-photography-of-embalse-penol-guatape-in-colombia-13774044/)</li>
          <li>Isla Barú (tarjeta): Unsplash — Barú Isla, Colombia. [2](https://unsplash.com/photos/body-of-water-during-sunset-aazaM2GV24I)</li>
          <li>Coveñas (tarjeta): Pexels — playa en Coveñas, Sucre. [3](https://www.pexels.com/photo/aerial-view-of-relaxed-beachgoer-in-covenas-colombia-33802889/)</li>
          <li>Doradal (Santorini colombiano): busca foto libre en Pexels y reemplaza el placeholder (resultados sugeridos). [4](https://www.pexels.com/search/santorini%20colombiano/)</li>
        </ul>
      </details>

      <p className="copy">© <span id="year">{new Date().getFullYear()}</span> Encanto Viajero. Todos los derechos reservados.</p>
    </div>
  </footer>
)
export default Footer