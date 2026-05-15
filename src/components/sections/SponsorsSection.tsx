import physis from "../../assets/physis.png";
import aca from "../../assets/aca.png";
import farmaquip from "../../assets/farmaquip.png";
import colombo from "../../assets/colombo.png";
import lapelada from "../../assets/lapelada.png";

const sponsors = [
  { src: physis, name: "Physis" },
  { src: aca, name: "ACA" },
  { src: farmaquip, name: "Farmquip" },
  { src: colombo, name: "Colombo" },
  { src: lapelada, name: "La Pelada" },
];

export default function SponsorsSection() {
  return (
    <section
      id="sponsors"
      className="relative z-10 -mt-10 rounded-t-[40px] overflow-hidden shadow-[0px_-5px_4px_0px_rgba(0,0,0,0.25)] py-16 md:py-20"
      style={{
        background: "linear-gradient(to bottom, #e5e5e5 0%, #ffffff 100%)",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        <h2 className="text-center text-[#b2b2b2] text-[32px] md:text-[48px] tracking-[-0.025em] mb-10 md:mb-14">
          <span className="font-bold">Ellos</span>{" "}
          <span className="font-normal">confían en nosotros</span>
        </h2>
        <div className="flex items-center justify-center gap-6 md:gap-10 flex-wrap">
          {sponsors.map((s) => (
            <img
              key={s.name}
              src={s.src}
              alt={s.name}
              className="h-[70px] md:h-[130px] w-auto object-contain"
            />
          ))}
        </div>
        <div className="mt-14 md:mt-20 border-t border-[#d9d9d9]" />
      </div>
    </section>
  );
}
