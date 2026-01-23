import { useState } from "react";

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
    <header className="fixed top-0 left-0 right-0 bg-white h-[70px] md:h-[90px] z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-10 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <div className="text-lg md:text-2xl font-bold text-[#a63a2b]">
            HDF CAMPO
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          <button
            onClick={() => onNavigate("servicios")}
            className="text-sm font-semibold text-[#212121] hover:text-[#a63a2b] transition-colors"
          >
            Servicios
          </button>
          <button
            onClick={() => onNavigate("sobre-nosotros")}
            className="text-sm font-semibold text-[#212121] hover:text-[#a63a2b] transition-colors"
          >
            Sobre nosotros
          </button>
          <button
            onClick={() => onNavigate("comunidad")}
            className="text-sm font-semibold text-[#212121] hover:text-[#a63a2b] transition-colors"
          >
            Comunidad Ganadera
          </button>
          <button
            onClick={() => onNavigate("sponsors")}
            className="text-sm font-semibold text-[#212121] hover:text-[#a63a2b] transition-colors"
          >
            Sponsors
          </button>
        </nav>

        {/* Contact Button - Desktop */}
        <button className="hidden md:flex bg-[#a63a2b] text-white px-4 md:px-8 py-2 md:py-3 rounded-full text-xs md:text-sm font-bold hover:bg-[#8b2f21] transition-colors items-center gap-2">
          Contácto
          <span className="text-xs">↗</span>
        </button>

        {/* Hamburger Menu - Mobile */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden flex flex-col gap-1.5 w-6 h-6 justify-center"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-full bg-[#212121] transition-transform ${
              isMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-full bg-[#212121] transition-opacity ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-full bg-[#212121] transition-transform ${
              isMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-[70px] left-0 right-0 bg-white shadow-lg border-t">
          <nav className="flex flex-col px-4 py-4">
            <button
              onClick={() => handleNavigate("servicios")}
              className="text-left py-3 text-sm font-semibold text-[#212121] hover:text-[#a63a2b] transition-colors border-b border-gray-100"
            >
              Servicios
            </button>
            <button
              onClick={() => handleNavigate("sobre-nosotros")}
              className="text-left py-3 text-sm font-semibold text-[#212121] hover:text-[#a63a2b] transition-colors border-b border-gray-100"
            >
              Sobre nosotros
            </button>
            <button
              onClick={() => handleNavigate("comunidad")}
              className="text-left py-3 text-sm font-semibold text-[#212121] hover:text-[#a63a2b] transition-colors border-b border-gray-100"
            >
              Comunidad Ganadera
            </button>
            <button
              onClick={() => handleNavigate("sponsors")}
              className="text-left py-3 text-sm font-semibold text-[#212121] hover:text-[#a63a2b] transition-colors border-b border-gray-100"
            >
              Sponsors
            </button>
            <button className="mt-4 bg-[#a63a2b] text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-[#8b2f21] transition-colors flex items-center justify-center gap-2">
              Contácto
              <span className="text-xs">↗</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
