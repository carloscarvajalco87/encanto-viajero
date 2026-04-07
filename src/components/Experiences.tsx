import React from "react";
import { EXPERIENCES } from "../data/experiences";

const Experiences: React.FC = () => {
  return (
    <section id="experiencias" aria-labelledby="experiencias-title">
      <div className="container">
        <h2 className="section-title" id="experiencias-title">
          Experiencias inolvidables
        </h2>
        <p className="section-sub">
          Seleccionadas por expertos locales para que vivas Colombia de forma
          auténtica.
        </p>

        <div className="grid cards">
          {EXPERIENCES.map((exp) => (
            <article className="card" key={exp.id}>
              <div className="card-media">
                <img src={exp.image} alt={exp.title} />
              </div>
              <div className="card-body">
                <h3>{exp.title}</h3>
                <p>{exp.description}</p>
                <div className="meta">
                  {exp.tags.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                  <span className="price">{exp.priceFrom}</span>
                </div>
                <div className="card-cta">
                  <a href="#" className="btn btn-secondary">
                    Reserva
                  </a>
                  <a href="#" className="btn btn-outline">
                    Ver detalles
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Experiences;
