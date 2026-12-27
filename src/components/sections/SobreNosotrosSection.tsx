import photo1 from "../../assets/images/quienes-somos-1.png";
import photo2 from "../../assets/images/quienes-somos-2.jpg";
import verifiedIcon from "../../assets/icons/verified-red.svg";

const benefits = [
  "Presencia real en el campo",
  "Audiencia 100% agroganadera",
  "Contenido que genera resultados",
];

export default function SobreNosotrosSection() {
  return (
    <section
      id="sobre-nosotros"
      className="relative z-10 -mt-10 rounded-[40px] overflow-hidden py-20 md:py-28"
      style={{
        background:
          "radial-gradient(ellipse at 75% 54%, #3c3c3c 0%, #212121 100%)",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 flex flex-col lg:flex-row gap-12 lg:gap-8 items-start">
        {/* Left — text */}
        <div className="flex-1">
          <div className="inline-flex items-center justify-center bg-[rgba(255,1,1,0.1)] px-5 py-2.5 rounded-[25px] mb-8">
            <span className="text-[#a63a2b] font-black text-[20px] tracking-[-0.03em] leading-none">
              QUIÉNES SOMOS
            </span>
          </div>

          <h2 className="font-black text-white text-[clamp(28px,4vw,48px)] leading-none tracking-[-0.03em] mb-6">
            Presencia en el campo,
            <br />
            resultados en las redes.
          </h2>

          <div className="text-white text-[clamp(14px,1.5vw,24px)] leading-none tracking-[-0.03em] space-y-6 max-w-[590px]">
            <p>
              HDF Campo nace de algo muy simple: conocemos el campo desde
              adentro y entendemos cómo comunicarlo.
            </p>
            <p>
              No hablamos desde afuera. Sabemos cómo se vive un remate, cómo se
              mueve el productor y qué necesita ver para confiar.
            </p>
            <p>
              Por eso trabajamos conectando marcas con el sector ganadero de
              forma directa, clara y efectiva.
            </p>
            <p>
              Nuestra misión es lograr que cada mensaje llegue donde realmente
              importa: al productor.
            </p>
          </div>

          <ul className="mt-8 flex flex-col gap-5">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-4">
                <span className="size-9 shrink-0 flex items-center justify-center">
                  <img src={verifiedIcon} alt="" className="w-[33px] h-[31.5px]" />
                </span>
                <span className="text-white text-[clamp(14px,1.2vw,20px)] leading-none tracking-[-0.03em]">
                  {b}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right — photos */}
        <div className="hidden lg:flex flex-1 relative min-h-[620px] justify-center items-center">
          {/* Photo 2 (background, tilted) */}
          <div
            className="absolute top-[0px] left-[80px] w-[386px] h-[386px] rounded-[40px] overflow-hidden shadow-[2px_5px_10px_rgba(0,0,0,0.25)]"
            style={{ transform: "rotate(11.51deg)" }}
          >
            <img src={photo2} alt="" className="w-full h-full object-cover" />
          </div>

          {/* Photo 1 (foreground) */}
          <div
            className="absolute top-[230px] left-[170px] w-[352px] h-[352px] rounded-[40px] overflow-hidden shadow-[2px_5px_10px_rgba(0,0,0,0.25)]"
          >
            <img src={photo1} alt="" className="w-full h-full object-cover" />
          </div>

          {/* +20 años badge */}
          <div className="absolute bottom-[0px] left-[56px] bg-[rgba(255,255,255,0.4)] px-10 py-2.5 rounded-[30px]">
            <p className="font-black text-white text-[24px] leading-none tracking-[-0.03em]">
              +20 años
            </p>
            <p className="text-white text-[16px] leading-none">
              ACOMPAÑANDO AL
            </p>
            <p className="text-white text-[16px] leading-none">
              CAMPO ARGENTINO
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
