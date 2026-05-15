import celular from "../../assets/celular.png";
import verificadoAzul from "../../assets/verificado azul.png";
import simbolosArriba from "../../assets/simbolos arriba principal.png";
import simbolosAbajo from "../../assets/simbolos abajo principal.png";

const benefits = [
  "Acceso exclusivo a grupos de Whatsapp",
  "Reportes semanales del mercado ganadero",
  "Invitaciones a eventos, expos & remates",
];

export default function ComunidadSection() {
  return (
    <section
      id="comunidad"
      className="relative overflow-hidden py-20 md:py-28"
      style={{
        background:
          "radial-gradient(ellipse at 65% 50%, #668cc0 0%, #587296 25%, #4a596c 50%, #424353 75%, #3a3a3a 100%)",
      }}
    >
      {/* Background symbol clusters */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={simbolosArriba}
          alt=""
          className="absolute top-0 right-0 w-[40%] opacity-50"
        />
        <img
          src={simbolosAbajo}
          alt=""
          className="absolute bottom-0 left-0 w-[40%] opacity-50"
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-16 flex flex-col lg:flex-row items-start gap-12 lg:gap-8">
        {/* Left — content */}
        <div className="flex-1">
          <h2 className="font-black text-white leading-none tracking-[-0.05em] text-[clamp(52px,8vw,128px)]">
            Comunidad
            <br />
            Ganadera
          </h2>
          <p className="text-white text-[clamp(16px,1.5vw,24px)] leading-none tracking-[-0.03em] mt-8 max-w-[520px]">
            Formá parte del grupo de networking más influyente del sector.
            Compartí experiencias, accedé a precios de referencia y conectá con
            los protagonistas del campo argentino.
          </p>

          <ul className="mt-8 flex flex-col gap-5">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-4">
                <img src={verificadoAzul} alt="" className="w-9 h-9 shrink-0" />
                <span className="text-white text-[clamp(14px,1.2vw,20px)] leading-none tracking-[-0.03em]">
                  {b}
                </span>
              </li>
            ))}
          </ul>

          <button className="mt-10 flex items-center gap-3 bg-[rgba(102,140,192,0.5)] text-white px-5 py-4 rounded-full text-[clamp(16px,1.5vw,24px)] font-bold tracking-[-0.03em] hover:bg-[rgba(102,140,192,0.7)] transition-colors cursor-pointer">
            <svg className="w-9 h-9 shrink-0" viewBox="0 0 36 36" fill="white" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 18c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-12 0c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5zm12 0c-.42 0-.87.03-1.38.08C24.24 21.15 25 22.77 25 25v2h8v-2c0-3.33-6.67-5-9-5z"/>
            </svg>
            Unirse vía Whatsapp
          </button>
        </div>

        {/* Right — phone image */}
        <div className="hidden lg:flex flex-1 justify-center items-center">
          <div
            className="rounded-[30px] overflow-hidden"
            style={{ transform: "rotate(5.75deg)" }}
          >
            <img
              src={celular}
              alt="Comunidad Ganadera app"
              className="w-[350px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
