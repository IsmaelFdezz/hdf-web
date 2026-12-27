import phoneImg from "../../assets/images/phone-comunidad.png";
import verifiedIcon from "../../assets/icons/verified-blue.svg";
import peopleIcon from "../../assets/icons/people.svg";
import logoMark from "../../assets/icons/logo-mark-white.svg";

const bgLogos = [
  { top: "-10%", right: "0%", size: 240, opacity: 0.5, rotate: -158.6 },
  { top: "-5%", right: "10%", size: 186, opacity: 0.5, rotate: -158.6 },
  { top: "5%", right: "20%", size: 104, opacity: 0.5, rotate: -158.6 },
  { top: "-8%", right: "28%", size: 169, opacity: 0.5, rotate: -158.6 },
  { top: "15%", right: "5%", size: 119, opacity: 0.5, rotate: -158.6 },
  { top: "25%", right: "18%", size: 73, opacity: 0.5, rotate: -158.6 },
  { bottom: "5%", left: "-2%", size: 214, opacity: 0.5, rotate: 16.01 },
  { bottom: "15%", left: "0%", size: 166, opacity: 0.5, rotate: 16.01 },
  { bottom: "25%", left: "8%", size: 108, opacity: 0.5, rotate: 16.01 },
  { bottom: "5%", left: "15%", size: 92, opacity: 0.5, rotate: 16.01 },
  { bottom: "18%", left: "22%", size: 65, opacity: 0.5, rotate: 16.01 },
];

const benefits = [
  "Acceso exclusivo a grupos de Whatsapp",
  "Reportes semanales del mercado ganadero",
  "Invitaciones a eventos, expos & remates",
];

export default function ComunidadSection() {
  return (
    <section
      id="comunidad"
      className="relative -mt-10 overflow-hidden pt-30 pb-30 md:pt-38 md:pb-38"
      style={{
        background:
          "radial-gradient(ellipse at 65% 50%, #668cc0 0%, #587296 25%, #4a596c 50%, #424353 75%, #3a3a3a 100%)",
      }}
    >
      {/* Background logo marks */}
      <div className="absolute inset-0 pointer-events-none">
        {bgLogos.map((l, i) => (
          <img
            key={i}
            src={logoMark}
            alt=""
            className="absolute"
            style={{
              top: l.top,
              bottom: (l as { bottom?: string }).bottom,
              left: (l as { left?: string }).left,
              right: (l as { right?: string }).right,
              width: l.size,
              height: l.size,
              opacity: l.opacity,
              transform: `rotate(${l.rotate}deg)`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-16 flex flex-col lg:flex-row items-start gap-12 lg:gap-8">
        {/* Left — content */}
        <div className="flex-1">
          <h2 className="font-black text-white/90 leading-none tracking-[-0.05em] text-[clamp(52px,8vw,128px)]">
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
                <span className="size-9 shrink-0 flex items-center justify-center">
                  <img src={verifiedIcon} alt="" className="w-[33px] h-[31.5px]" />
                </span>
                <span className="text-white text-[clamp(14px,1.2vw,20px)] leading-none tracking-[-0.03em]">
                  {b}
                </span>
              </li>
            ))}
          </ul>

          <button className="mt-10 flex items-center justify-center gap-[10px] bg-[rgba(102,140,192,0.5)] text-white px-[22px] py-4 rounded-[100px] text-[clamp(16px,1.5vw,24px)] font-bold tracking-[-0.03em] hover:bg-[rgba(102,140,192,0.7)] transition-colors cursor-pointer">
            <img src={peopleIcon} alt="" className="w-9 h-9" />
            Unirse vía Whatsapp
          </button>
        </div>

        {/* Right — phone image */}
        <div className="hidden lg:flex flex-1 justify-center items-center">
          <div
            className="shadow-[10px_20px_25px_rgba(0,0,0,0.25)]"
            style={{ transform: "rotate(5.75deg)" }}
          >
            <img
              src={phoneImg}
              alt="Comunidad Ganadera app"
              className="w-[294px] h-[656px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
