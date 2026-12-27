import physis from "../../assets/sponsors/physis.png";
import aca from "../../assets/sponsors/aca.png";
import farmquip from "../../assets/sponsors/farmquip.png";
import colombo from "../../assets/sponsors/colombo.png";
import laPelada from "../../assets/sponsors/la-pelada.png";

const sponsors = [
  { src: physis, name: "Physis", rounded: true },
  { src: aca, name: "ACA" },
  { src: farmquip, name: "Farmquip Argentina" },
  { src: colombo, name: "Colombo" },
  { src: laPelada, name: "Estancia La Pelada" },
];

export default function SponsorsSection() {
  return (
    <section
      id="sponsors"
      className="relative z-10 -mt-10 rounded-t-[40px] overflow-hidden shadow-[0px_-5px_4px_0px_rgba(0,0,0,0.25)] pt-[78px] pb-[76px]"
      style={{
        background: "linear-gradient(to bottom, #e5e5e5 42.585%, #ffffff 100%)",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-16">
        <h2 className="text-center font-medium text-[#b2b2b2] text-[36px] md:text-[48px] leading-none tracking-[-0.025em]">
          <span className="hidden md:inline">
            <span className="font-bold">Ellos</span> confían en nosotros
          </span>
          <span className="md:hidden">Confían en nosotros</span>
        </h2>
        <div className="mt-[34px] flex items-center justify-center gap-5 flex-wrap">
          {sponsors.map((s) => (
            <div key={s.name} className="shrink-0 size-[107px] md:size-[200px]">
              <img
                src={s.src}
                alt={s.name}
                className={`size-full object-cover ${s.rounded ? "rounded-full" : ""}`}
              />
            </div>
          ))}
        </div>
        <div className="mt-[34px] mx-auto max-w-[1036px] h-[2px] bg-[#d9d9d9]" />
      </div>
    </section>
  );
}
