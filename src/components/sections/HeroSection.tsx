import simbolosArriba from "../../assets/simbolos arriba principal.png";
import simbolosAbajo from "../../assets/simbolos abajo principal.png";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center"
      style={{
        background:
          "radial-gradient(ellipse at 50% 48%, #a32e2e 0%, #702020 50%, #571919 75%, #3d1111 100%)",
      }}
    >
      {/* Background symbol clusters */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={simbolosArriba}
          alt=""
          className="absolute top-0 right-0 w-[45%] opacity-50"
        />
        <img
          src={simbolosAbajo}
          alt=""
          className="absolute bottom-0 left-0 w-[45%] opacity-60"
        />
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
