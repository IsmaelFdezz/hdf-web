import logoMark from "../../assets/icons/logo-mark-dark.svg";

const bgLogos = [
  // top-right cluster
  { left: "15%", top: -60, size: 131, rotate: -169.21 },
  { left: "23.5%", top: 115, size: 23, rotate: -169.21 },
  { left: "32.6%", top: 81, size: 46, rotate: -169.21 },
  { left: "35.8%", top: -71, size: 57, rotate: -169.21 },
  { left: "47%", top: 51, size: 81, rotate: -169.21 },
  { left: "56.8%", top: 224, size: 21, rotate: -169.21 },
  { left: "58.2%", top: -37, size: 59, rotate: -169.21 },
  { left: "67%", top: 98, size: 34, rotate: -169.21 },
  { left: "70.7%", top: 220, size: 21, rotate: -169.21 },
  { left: "74.9%", top: 0, size: 94, rotate: -169.21 },
  { left: "77.3%", top: 155, size: 53, rotate: -169.21 },
  { left: "91%", top: 299, size: 29, rotate: -169.21 },
  { left: "91.7%", top: 15, size: 145, rotate: -169.21 },
  // bottom-left cluster
  { left: "-11.7%", bottom: 200, size: 93, rotate: 10.63 },
  { left: "4.8%", bottom: 282, size: 29, rotate: 10.63 },
  { left: "-6.5%", bottom: -7, size: 145, rotate: 10.63 },
  { left: "16.3%", bottom: 142, size: 53, rotate: 10.63 },
  { left: "25.8%", bottom: 199, size: 21, rotate: 10.63 },
  { left: "15%", bottom: -5, size: 94, rotate: 10.63 },
  { left: "28.4%", bottom: 83, size: 34, rotate: 10.63 },
  { left: "39.7%", bottom: 207, size: 21, rotate: 10.63 },
  { left: "35%", bottom: -48, size: 59, rotate: 10.63 },
  { left: "44.1%", bottom: 44, size: 81, rotate: 10.63 },
  { left: "57.5%", bottom: -82, size: 57, rotate: 10.63 },
  { left: "61.7%", bottom: 68, size: 46, rotate: 10.63 },
  { left: "71.6%", bottom: -57, size: 131, rotate: 10.63 },
  { left: "72.9%", bottom: 99, size: 23, rotate: 10.63 },
];

export default function ContactoSection() {
  return (
    <section
      id="contacto"
      className="relative -mt-10 overflow-hidden bg-white pt-[217px] pb-[200px] lg:min-h-[1048px]"
    >
      {/* Background logo marks */}
      <div className="absolute inset-0 pointer-events-none">
        {bgLogos.map((l, i) => (
          <img
            key={i}
            src={logoMark}
            alt=""
            className="absolute opacity-60"
            style={{
              left: l.left,
              top: l.top,
              bottom: l.bottom,
              width: l.size,
              height: l.size,
              transform: `rotate(${l.rotate}deg)`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 px-5 md:px-10 text-center">
        <h2 className="font-black text-[#212121]/90 text-[clamp(44px,8.2vw,105px)] leading-none tracking-[-0.05em]">
          <span className="font-normal">Hablemos de tu </span>
          empresa.
        </h2>
        <p className="mx-auto mt-3 max-w-[702px] text-[#212121] text-[clamp(20px,3.1vw,40px)] leading-none tracking-[-0.03em]">
          Llegá a más de 30.000 productores ganaderos de todo el país.
          Completá el formulario o escribinos directamente.
        </p>
      </div>
    </section>
  );
}
