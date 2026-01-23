export default function HeroSection() {
  return (
    <section className="pt-[70px] md:pt-[90px] min-h-screen bg-linear-to-b from-white to-[#a63a2b] flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-5xl mx-auto">
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-4 md:mb-6">
          +30.000 Contáctos
        </h1>
        <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 md:mb-12">
          Potenciamos la acción del campo
        </p>
        <button className="bg-linear-to-b from-[#cf4a38] to-[#a63a2b] text-white px-6 sm:px-8 md:px-12 py-3 md:py-4 rounded-full text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold hover:opacity-90 transition-opacity">
          Conocé nuestros servicios
        </button>
      </div>
    </section>
  );
}
