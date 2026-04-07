export type Experience = {
  id: string;
  title: string;
  description: string;
  priceFrom: string;
  tags: string[];
  image: string;
};

export const EXPERIENCES: Experience[] = [
  {
    id: "guatape",
    title: "Guatapé: Agua y Roca",
    description:
      "Asciende el Peñol, recorre el malecón y descubre sus calles coloridas.",
    priceFrom: "Desde $49",
    tags: ["⛰️ Aventura", "🚤 Lago"],
    // Pexels: Embalse Peñol‑Guatapé (libre)
    image:
      "https://brookebeyond.com/wp-content/uploads/2020/02/79C3D960-6D04-48E3-B5D7-7A0600592D7E-1536x1152.jpeg",
  },
  {
    id: "doradal",
    title: "Doradal: Santorini colombiano",
    description: "Calles empedradas, fachadas blancas y detalles azules.",
    priceFrom: "Desde $55",
    tags: ["🏛️ Arquitectura", "🌿 Clima cálido"],
    // Reemplázala por una foto libre de La Aldea (placeholder temporal)
    image:
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/502723020.jpg?k=19ff9d64a654a26e7092e0bbfe02e371f0e8aa029eeed39c0f26daab65fdb8b3&o=",
  },
  {
    id: "baru",
    title: "Isla Barú: Caribe cercano",
    description: "Aguas turquesa y arenas blancas para desconectar.",
    priceFrom: "Desde $79",
    tags: ["🏝️ Playa", "🛶 Snorkel"],
    // Unsplash: Barú, Colombia (libre)
    image:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/92/95/6b/playa-blanca.jpg?w=1400&h=1400&s=1",
  },
  {
    id: "coveñas",
    title: "Coveñas: calma caribe",
    description: "Playas tranquilas del Golfo de Morrosquillo y San Bernardo.",
    priceFrom: "Desde $65",
    tags: ["🌞 Relax", "🛥️ Islas cercanas"],
    // Pexels: Coveñas (libre)
    image:
      "https://condominiovistamar.com/wp-content/uploads/2025/07/playa-la-cienaga.webp",
  },
];
