import Button from "@/components/ui/Button";
export default function CTA() {
  return (
    <section
      className="
        relative
        overflow-hidden
        py-32
      "
    >
      {/* Fondo */}
      <div className="absolute inset-0 bg-[#1A1A1A]" />

      {/* Overlay rojo suave */}
      <div className="absolute inset-0 bg-[#7A1E1E]/20" />

      {/* Contenido */}
      <div className="relative mx-auto max-w-4xl px-6 text-center text-white">
        <span
          className="
            text-sm
            uppercase
            tracking-[0.3em]
            text-white/70
          "
        >
          Mirador La Cruz
        </span>

        <h2
          className="
            mt-6
            text-4xl
            font-bold
            leading-tight
            md:text-6xl
          "
        >
          Hay lugares que se visitan.
        </h2>

        <p
          className="
            mt-4
            text-xl
            text-white/80
            md:text-2xl
          "
        >
          Otros que se recuerdan.
        </p>

        <Button href="#visit">
         Planear mi visita
         </Button>

         
      </div>
    </section>
  );
}