const logoMark = "https://www.figma.com/api/mcp/asset/e1bebf24-1031-401f-999c-1015dd87b088";

const bgLogos = [
  // top-right cluster
  { top: "-5%", right: "10%", size: 131, opacity: 0.5, rotate: -164.9 },
  { top: "2%", right: "22%", size: 57, opacity: 0.5, rotate: -164.9 },
  { top: "8%", right: "5%", size: 94, opacity: 0.5, rotate: -164.9 },
  { top: "15%", right: "18%", size: 80, opacity: 0.5, rotate: -164.9 },
  { top: "15%", right: "0%", size: 145, opacity: 0.5, rotate: -164.9 },
  { top: "22%", right: "28%", size: 34, opacity: 0.5, rotate: -164.9 },
  { top: "22%", right: "14%", size: 53, opacity: 0.5, rotate: -164.9 },
  { top: "28%", right: "8%", size: 29, opacity: 0.5, rotate: -164.9 },
  // bottom-left cluster
  { bottom: "32%", left: "-2%", size: 108, opacity: 0.6, rotate: 10.63 },
  { bottom: "24%", left: "2%", size: 169, opacity: 0.6, rotate: 10.63 },
  { bottom: "16%", left: "-1%", size: 66, opacity: 0.6, rotate: 10.63 },
  { bottom: "28%", left: "14%", size: 62, opacity: 0.6, rotate: 10.63 },
  { bottom: "18%", left: "8%", size: 110, opacity: 0.6, rotate: 10.63 },
  { bottom: "10%", left: "18%", size: 69, opacity: 0.6, rotate: 10.63 },
  { bottom: "22%", left: "26%", size: 40, opacity: 0.6, rotate: 10.63 },
  { bottom: "30%", left: "24%", size: 153, opacity: 0.6, rotate: 10.63 },
];

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center"
      style={{
        background:
          "radial-gradient(ellipse at 50% 48%, #a32e2e 0%, #702020 50%, #571919 75%, #3d1111 100%)",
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

      {/* Main content */}
      <div className="relative text-center text-white px-4 z-10">
        <h1
          className="font-black leading-none tracking-[-0.05em] text-[clamp(52px,10vw,128px)]"
          style={{ opacity: 0.9 }}
        >
          Potenciamos la
          <br />
          acción del campo
        </h1>
        <p className="font-bold leading-[1.4] tracking-[-0.03em] text-[clamp(28px,5vw,64px)] mt-4 md:mt-6">
          +30.000 Contáctos
        </p>
      </div>
    </section>
  );
}
