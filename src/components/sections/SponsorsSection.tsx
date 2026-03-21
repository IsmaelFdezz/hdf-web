const sponsors = [
  { src: "https://www.figma.com/api/mcp/asset/58b74e20-eedc-4e02-a867-73789666c061", name: "Physis" },
  { src: "https://www.figma.com/api/mcp/asset/b0f43658-f467-4d72-bd6e-f1970dcc2355", name: "ACA" },
  { src: "https://www.figma.com/api/mcp/asset/db8c4466-d7f6-47ae-a21c-2848ea20e779", name: "Farm" },
  { src: "https://www.figma.com/api/mcp/asset/db8ad322-64d9-4e78-89bc-a7f3283f1375", name: "Colombo" },
  { src: "https://www.figma.com/api/mcp/asset/cf035b2b-6b46-4b84-bb11-8f3e65ebd86a", name: "La Pelada" },
];

export default function SponsorsSection() {
  return (
    <section
      id="sponsors"
      className="relative z-10 -mt-10 rounded-t-[40px] overflow-hidden shadow-[0px_-5px_4px_0px_rgba(0,0,0,0.25)] py-16 md:py-20"
      style={{
        background: "linear-gradient(to bottom, #e5e5e5 0%, #ffffff 100%)",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        <h2 className="text-center font-bold text-[#b2b2b2] text-[32px] md:text-[48px] tracking-[-0.025em] mb-10 md:mb-14">
          Confían en nosotros
        </h2>
        <div className="flex items-center justify-center gap-5 flex-wrap">
          {sponsors.map((s) => (
            <div
              key={s.name}
              className="shrink-0 size-[120px] md:size-[200px] rounded-full overflow-hidden"
            >
              <img
                src={s.src}
                alt={s.name}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
        <div className="mt-14 md:mt-20 border-t border-[#d9d9d9]" />
      </div>
    </section>
  );
}
