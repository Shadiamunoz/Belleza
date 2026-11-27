/**
 * Botón primario/acciones. Token de primario/acción (#788B73), texto blanco,
 * estilo elegante: esquina redondeada, sombra sutil, transiciones suaves.
 * Nota de contraste AA: white-on-#788B73 mide 3.66 (3:1); con font-bold +
 * text-xl cumple AA para texto grande. Para AA estricto en texto normal
 * (4.5:1), el label del botón sería #465748 sobre fondo blanco.
 */
export default function PrimaryButton({ children, href, onClick, type = "button", className = "" }) {
  const base =
    "inline-flex items-center justify-center rounded-xl bg-[#788B73] px-6 py-2.5 text-white font-bold text-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]";

  if (href) {
    return <a href={href} className={`${base} ${className}`}>{children}</a>;
  }
  return (
    <button type={type} onClick={onClick} className={`${base} ${className}`}>
      {children}
    </button>
  );
}
