import { CalendarClock, Sparkles, BarChart3 } from "lucide-react";

const features = [
  {
    Icon: CalendarClock,
    title: "Reservas y Agenda",
    description:
      "Gestiona tus turnos en segundos con recordatorios por email y SMS.",
  },
  {
    Icon: Sparkles,
    title: "Belleza Personalizada",
    description:
      "Cada tratamiento está diseñado para el tipo de piel, cabello y sonrisa que te identifican.",
  },
  {
    Icon: BarChart3,
    title: "Resultados Visibles",
    description:
      "Seguimiento constante de tus progresos para mejorar paso a paso.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-[#FFFFFF] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-[#465748] font-semibold text-2xl sm:text-3xl md:text-4xl text-center">
          Servicios que funcionan para ti
        </h2>
        <p className="mt-3 text-[#344238] font-normal text-sm sm:text-base text-center max-w-2xl mx-auto">
          Cada tratamiento en Belleza Estética está pensado con tecnología y tradición para que veas
          los resultados que mereces.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {features.map(({ Icon, title, description }) => (
            <div key={title} className="bg-[#FFFFFF] rounded-xl p-6 shadow-sm">
              <Icon className="text-[#788B73] mb-4" width={28} height={28} aria-hidden="true" />
              <h3 className="text-[#465748] font-bold text-xl mb-2">{title}</h3>
              <p className="text-[#344238] font-normal text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
