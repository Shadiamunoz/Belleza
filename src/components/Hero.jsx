import { useState } from "react";
import PrimaryButton from "./PrimaryButton";

const heroImage = "https://chatgpt.com/c/6b0077b3-41c4-83e9-be18-19891bd8474d";

export default function Hero() {
  const [status, setStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus("¡Gracias! Nos pondremos en contacto pronto.");
  };

  return (
    <section id="hero" className="bg-[#F3F2EA] pt-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        <div>
          <h1 className="text-[#465748] font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-tight">
            Belleza Estética, hecha a tu medida
          </h1>
          <p className="mt-4 text-[#344238] font-normal text-lg sm:text-xl leading-relaxed max-w-xl">
            Somos un centro de belleza estético donde cada detalle cuenta. Ofrecemos tratamientos
            personalizados que potencian tu piel, tu cabello y tu sonrisa.
          </p>

          <form className="mt-6 flex max-w-md gap-3 bg-[#DDE2D3] rounded-xl p-4" onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              required
              placeholder="Tu correo electrónico"
              className="flex-1 min-w-0 bg-transparent text-[#344238] placeholder:text-[#344238] focus:outline-none"
            />
            <PrimaryButton type="submit">Empezar prueba</PrimaryButton>
          </form>
          {status && <p className="mt-3 text-[#465748] font-medium">{status}</p>}
        </div>

        <div className="rounded-xl shadow-sm overflow-hidden">
          <img
            src={heroImage}
            alt="Belleza Estética, hecha a tu medida"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
}
