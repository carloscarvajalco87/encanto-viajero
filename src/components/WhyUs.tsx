const items = [
  {
    icon: "👣",
    title: "Guías locales",
    text: "Experiencias lideradas por quienes cuidan el territorio.",
  },
  {
    icon: "🌱",
    title: "Sostenibilidad",
    text: "Aliados responsables, rutas de bajo impacto.",
  },
  {
    icon: "🛡️",
    title: "Seguridad",
    text: "Estándares verificados, grupos pequeños y soporte 24/7.",
  },
  {
    icon: "✨",
    title: "A tu medida",
    text: "Planes personalizados según intereses.",
  },
];

const WhyUs = () => (
  <section id="por-que-nosotros" className="why" aria-labelledby="why-title">
    <div className="container">
      <h2 className="section-title" id="why-title">
        Viaja con impacto positivo
      </h2>
      <p className="section-sub">
        Autenticidad, seguridad y respeto por los territorios.
      </p>
      <div className="grid why-grid">
        {items.map((i) => (
          <div className="why-item" key={i.title}>
            <div className="why-icon" aria-hidden="true">
              {i.icon}
            </div>
            <h4>{i.title}</h4>
            <p>{i.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
export default WhyUs;
