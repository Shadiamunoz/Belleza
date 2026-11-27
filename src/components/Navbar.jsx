import { useState } from "react";
import { Menu, X } from "lucide-react";
import PrimaryButton from "./PrimaryButton";

const links = [
  { href: "#features", label: "Features" },
  { href: "#precios", label: "Precios" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#F3F2EA] px-6 flex items-center">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        <a
          href="#hero"
          className="text-[#465748] font-bold text-lg tracking-tight transition-all duration-300 hover:text-[#788B73]"
        >
          Belleza Estética
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <a
              key={label}
              href={href}
              className="text-[#344238] font-normal transition-all duration-300 hover:text-[#788B73]"
            >
              {label}
            </a>
          ))}
          <PrimaryButton href="#hero">Empezar prueba</PrimaryButton>
        </nav>

        <button
          type="button"
          className="md:hidden text-[#344238] transition-all duration-300 hover:text-[#788B73]"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="absolute top-16 left-0 right-0 bg-[#F3F2EA] px-6 py-4 flex flex-col gap-4 z-40 md:hidden">
          {links.map(({ href, label }) => (
            <a
              key={label}
              href={href}
              className="text-[#344238] font-normal transition-all duration-300 hover:text-[#788B73]"
            >
              {label}
            </a>
          ))}
          <PrimaryButton href="#hero" className="w-full justify-center">
            Empezar prueba
          </PrimaryButton>
        </div>
      )}
    </header>
  );
}
