const services = [
  {
    icon: "https://www.figma.com/api/mcp/asset/2bdc4934-4597-4372-bef0-2af0b1e9af61",
    title: "Marketing & Publicidad",
    description:
      "Estrategias digitales pensadas para el campo.\nDesde campañas y redes hasta contenidos que generan resultados.",
  },
  {
    icon: "https://www.figma.com/api/mcp/asset/162691f0-6a35-47d4-908d-a2bbff0851f4",
    title: "Desarrollo Web & Apps",
    description:
      "Sitios y herramientas digitales para potenciar tu marca.\nDiseño moderno, adaptable y enfocado en resultados.",
  },
  {
    icon: "https://www.figma.com/api/mcp/asset/3b27a9dd-1666-42f2-b062-40cca2465bb8",
    title: "Contenido & Comunicación",
    description:
      "Producimos contenido visual, fotográfico y audiovisual para el agro.\nCreamos videos/reels dinámicos para redes sociales.",
  },
  {
    icon: "https://www.figma.com/api/mcp/asset/fbdeab6c-254e-4722-b11e-58f3a516ec4f",
    title: "Diseño & Branding",
    description:
      "Creamos identidades visuales que comunican la esencia del campo.\nLogos, manuales de marca y piezas gráficas que reflejan autenticidad y profesionalismo.",
  },
];

export default function ServiciosSection() {
  return (
    <section
      id="servicios"
      className="bg-white rounded-b-[40px] overflow-hidden py-16 md:py-20"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        <h2 className="font-black text-[#212121] text-[clamp(32px,6vw,80px)] leading-[1.1] tracking-[-0.03em] text-center mb-12 md:mb-16">
          Servicios que conectan
          <br />
          al agro con el mundo digital.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-[rgba(201,201,201,0.3)] rounded-[30px] p-6 md:p-7 min-h-[200px] flex flex-col justify-between"
            >
              <img src={s.icon} alt="" className="w-6 h-6 mb-4" />
              <div>
                <p className="font-bold text-[#212121] text-[18px] leading-[1.4] mb-1">
                  {s.title}
                </p>
                <p className="text-[#212121] text-[14px] leading-[1.4] whitespace-pre-line">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-10 md:mt-12 text-[18px]">
          <span className="text-[#212121] font-normal">
            ¿Querés potenciar tu marca en el sector agro?{" "}
          </span>
          <span className="text-[#a63a2b] font-bold cursor-pointer hover:underline">
            Contactános
          </span>
        </p>
      </div>
    </section>
  );
}
