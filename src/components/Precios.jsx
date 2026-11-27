import { Sparkles } from "lucide-react";
import PrimaryButton from "./PrimaryButton";

const pricing = [
  {
    title: "Facial rejuvenador",
    price: "$120",
    benefits: [
      "Facial de 90 min",
      "Exfoliación profunda",
      "Masaaje linfático",
      "Protector solar pro",
    ],
  },
  {
    title: "Depilación integral",
    price: "$95",
    benefits: [
      "Depilación facial y corporal",
      "Yaxiláser y brilicia",
      "Bikinis y espalda",
      "4 sesiones incluidas",
    ],
  },
  {
    title: "Brilicia Premium",
    price: "$85",
    benefits: [
      "Blanqueado dental",
      "Circulación gingival",
      "Cuido de la sonrisa",
      "Receta de cuidados a domicilio",
    ],
  },
];

export default function Precios() {
  return (
    <section id="precios" className="bg-[#F3F2EA] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-[#465748] font-semibold text-2xl sm:text-3xl md:text-4xl text-center">
          Planes y precios
        </h2>
        <p className="mt-3 text-[#344238] font-normal text-sm sm:text-base text-center max-w-2xl mx-auto">
          Elige el tratamiento que mejor se ajuste a tu rutina de belleza y día a día.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {pricing.map(({ title, price, benefits }) => (
            <div key={title} className="bg-[#FFFFFF] rounded-xl p-6 shadow-sm">
              <Sparkles className="text-[#788B73] mb-4" width={28} height={28} aria-hidden="true" />
              <h3 className="text-[#465748] font-bold text-xl mb-2">{title}</h3>
              <p className="text-[#344238] font-bold text-lg mb-3">{price}</p>
              <ul className="space-y-2 mb-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="text-[#344238] font-normal text-sm">
                    {benefit}
                  </li>
                ))}
              </ul>
              <PrimaryButton href="#hero">Reservar tratamiento</PrimaryButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
