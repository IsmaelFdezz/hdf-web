import "./App.css";
import Header from "./components/layout/Header";
import HeroSection from "./components/sections/HeroSection";
import ServiciosSection from "./components/sections/ServiciosSection";
import SobreNosotrosSection from "./components/sections/SobreNosotrosSection";
import ComunidadSection from "./components/sections/ComunidadSection";
import SponsorsSection from "./components/sections/SponsorsSection";

function App() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={scrollToSection} />
      <HeroSection />
      <ServiciosSection />
      <SobreNosotrosSection />
      <ComunidadSection />
      <SponsorsSection />
    </div>
  );
}

export default App;
