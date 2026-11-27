import { Share2, Globe, Video, Phone } from "lucide-react";

const legalLinks = [
  { label: "Términos y condiciones", href: "#terminos" },
  { label: "Política de privacidad", href: "#privacidad" },
  { label: "Política de cookies", href: "#cookies" },
  { label: "Aviso legal", href: "#aviso" },
];

const socialLinks = [
  { icon: Share2, label: "Instagram", href: "https://www.instagram.com/bellezaestetica" },
  { icon: Globe, label: "Facebook", href: "https://www.facebook.com/BellezaEstetica" },
  { icon: Video, label: "TikTok", href: "https://www.tiktok.com/@bellezaestetica" },
  { icon: Phone, label: "WhatsApp", href: "https://wa.me/521234567890" },
];

export default function Footer() {
  return (
    <footer className="bg-[#F3F2EA] py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h4 className="text-[#465748] font-semibold text-base mb-4">Legales</h4>
          <ul className="space-y-2">
            {legalLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="text-[#344238] font-normal text-sm transition-all duration-300 hover:text-[#788B73] hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[#465748] font-semibold text-base mb-4">Redes</h4>
          <div className="flex flex-wrap gap-4">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-[#344238] transition-all duration-300 hover:text-[#788B73]"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[#465748] font-semibold text-base mb-4">Derechos de autor</h4>
          <p className="text-[#344238] font-normal text-sm">
            © 2026 Belleza Estética. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
