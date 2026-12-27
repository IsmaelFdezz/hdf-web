import { useState } from "react";
import logoOrg from "../../assets/images/logo-hdf-campo.png";
import logoMarkRed from "../../assets/icons/logo-mark-red.svg";
import arrowUpRight from "../../assets/icons/arrow-up-right.svg";
import menuIcon from "../../assets/icons/menu.svg";
import closeIcon from "../../assets/icons/close.svg";

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

const navItems = [
  { label: "Servicios", id: "servicios" },
  { label: "Comunidad Ganadera", id: "comunidad" },
  { label: "Sobre nosotros", id: "sobre-nosotros" },
  { label: "Sponsors", id: "sponsors" },
];

export default function Header({ onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavigate = (sectionId: string) => {
    onNavigate(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-[90px] z-50 flex items-center justify-between px-5 md:px-10">
        {/* Logo */}
        <img src={logoOrg} alt="HDF Campo" className="h-[30px] w-[140px] object-cover" />

        {/* Desktop Nav Pill */}
        <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2">
          <div className="bg-[rgba(201,201,201,0.3)] backdrop-blur-sm flex items-center justify-center gap-[30px] w-[544px] px-[18px] py-[15px] rounded-[25px]">
            {navItems.map(({ label, id }) => (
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
        <button
          onClick={() => onNavigate("contacto")}
          className="hidden lg:flex items-center gap-[2px] h-[50px] bg-[rgba(166,58,43,0.5)] text-white px-[30px] py-[10px] rounded-[25px] text-[14px] font-bold leading-[1.4] tracking-[-0.025em] hover:bg-[rgba(166,58,43,0.7)] transition-colors cursor-pointer"
        >
          Contácto
          <img src={arrowUpRight} alt="" className="w-[6px] h-[6px]" />
        </button>

        {/* Hamburger — mobile */}
        <button
          onClick={() => setIsMenuOpen(true)}
          className="lg:hidden size-[38px] cursor-pointer"
          aria-label="Abrir menú"
        >
          <img src={menuIcon} alt="" className="size-full" />
        </button>
      </header>

      {/* Mobile drawer */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[60] bg-black/40" onClick={() => setIsMenuOpen(false)}>
          <div
            className="bg-white rounded-b-[35px] px-5 pt-[26px] pb-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <img src={logoMarkRed} alt="HDF Campo" className="size-[38px]" />
              <button
                onClick={() => setIsMenuOpen(false)}
                className="size-6 cursor-pointer"
                aria-label="Cerrar menú"
              >
                <img src={closeIcon} alt="" className="size-full" />
              </button>
            </div>
            <div className="mt-[49px] flex flex-col">
              {navItems.map(({ label, id }) => (
                <button
                  key={id}
                  onClick={() => handleNavigate(id)}
                  className="h-[70px] text-left text-black text-[14px] font-semibold leading-[1.4] border-b border-[#d3d3d3] cursor-pointer"
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              onClick={() => handleNavigate("contacto")}
              className="mt-[21px] h-10 w-[132px] bg-[#a63a2b] text-white px-[30px] py-[10px] rounded-[25px] text-[14px] font-bold leading-[1.4] tracking-[-0.025em] flex items-center justify-center gap-[2px] cursor-pointer"
            >
              Contácto
              <img src={arrowUpRight} alt="" className="w-[6px] h-[6px]" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
