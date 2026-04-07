import { useState } from 'react'
import logo from '../assets/encanto.viajero-1.png'

const Header = () => {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className={`container nav ${open ? 'open' : ''}`}>
        <a href="#" className="brand">
          <img src={logo} alt="Encanto Viajero" className="brand-logo" />
          <span className="brand-name">Encanto Viajero</span>
        </a>

        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="navList"
          aria-label="Abrir menú"
          onClick={() => setOpen(v => !v)}
        >
          ☰
        </button>

        <nav aria-label="Principal">
          <ul id="navList" onClick={(e) => {
            const t = e.target as HTMLElement
            if (t.tagName === 'A') setOpen(false)
          }}>
            <li><a href="#experiencias">Experiencias</a></li>
            <li><a href="#por-que-nosotros">Por qué nosotros</a></li>
            <li><a href="#testimonios">Opiniones</a></li>
          </ul>
        </nav>

        <div className="nav-cta">
          <a className="btn btn-secondary" href="#guia">Descargar guía</a>
          <a className="btn btn-primary" href="#reserva">Reservar ahora</a>
        </div>
      </div>
    </header>
  )
}
export default Header