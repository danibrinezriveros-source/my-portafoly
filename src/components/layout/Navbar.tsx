import { navigation } from "@/lib/navigation";

export default function Navbar() {
  return (
    <header
      className="
        fixed
        top-0
        left-0
        right-0
        z-50
        bg-white/90
        backdrop-blur-md
        border-b
        border-black/5
      "
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Marca */}
        <a
          href="#"
          className="
            text-lg
            font-bold
            tracking-wide
          "
        >
          Mirador La Cruz
        </a>

        {/* Navegación */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#place">El Lugar</a>
          <a href="#gallery">Galería</a>
          <a href="#experiences">Experiencia</a>
          <a href="#visit">Visita</a>
        </nav>

        {/* CTA */}
        <a
          href="#visit"
          className="
            rounded-full
            bg-[#7A1E1E]
            px-5
            py-2.5
            text-sm
            font-medium
            text-white
          "
        >
          Planear visita
        </a>
      </div>
    </header>
  );
}