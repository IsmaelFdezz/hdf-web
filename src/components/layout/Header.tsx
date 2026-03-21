import { useState } from "react";

const logoOrg = "https://www.figma.com/api/mcp/asset/7b7602b3-31d8-4733-a638-e963fd1562d5";

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavigate = (sectionId: string) => {
    onNavigate(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-[90px] z-50 flex items-center justify-between px-6 md:px-10">
        {/* Logo */}
        <img src={logoOrg} alt="HDF Campo" className="h-[30px] w-[140px] object-contain object-left" />

        {/* Desktop Nav Pill */}
        <nav className="hidden lg:flex">
          <div className="bg-[rgba(201,201,201,0.3)] backdrop-blur-sm flex items-center gap-[30px] px-[18px] py-[15px] rounded-[25px]">
            {[
              { label: "Servicios", id: "servicios" },
              { label: "Comunidad Ganadera", id: "comunidad" },
              { label: "Sobre nosotros", id: "sobre-nosotros" },
              { label: "Sponsors", id: "sponsors" },
            ].map(({ label, id }) => (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className="text-white text-[14px] font-semibold leading-[1.4] whitespace-nowrap hover:opacity-80 transition-opacity cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>
        </nav>

        {/* Contacto Button */}
        <button className="hidden lg:flex items-center gap-1 bg-[rgba(166,58,43,0.5)] text-white px-[30px] py-[10px] rounded-[25px] text-[14px] font-bold hover:bg-[rgba(166,58,43,0.7)] transition-colors cursor-pointer">
          Contácto
          <span className="text-[11px]">↗</span>
        </button>

        {/* Hamburger — mobile */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden flex flex-col gap-1.5 w-9 h-9 justify-center items-center"
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 w-6 bg-white transition-transform ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-0.5 w-6 bg-white transition-opacity ${isMenuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-white transition-transform ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </header>

      {/* Mobile drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#212121] flex flex-col px-5 pt-[113px]">
          {[
            { label: "Servicios", id: "servicios" },
            { label: "Comunidad Ganadera", id: "comunidad" },
            { label: "Sobre nosotros", id: "sobre-nosotros" },
            { label: "Sponsors", id: "sponsors" },
          ].map(({ label, id }) => (
            <button
              key={id}
              onClick={() => handleNavigate(id)}
              className="text-left py-[25px] text-white text-[20px] font-semibold border-b border-white/10"
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => setIsMenuOpen(false)}
            className="mt-auto mb-10 bg-[rgba(166,58,43,0.5)] text-white px-8 py-[10px] rounded-[25px] text-[14px] font-bold self-start flex items-center gap-1"
          >
            Contácto <span className="text-[11px]">↗</span>
          </button>
        </div>
      )}
    </>
  );
}
