import { hero } from "@/content/hero";
import Button from "@/components/ui/Button";
export default function Hero() {
  return (
    <section
      className="
        relative
        min-h-screen
        flex
        items-center
      "
    >
      {/* Imagen de fondo */}
      <div
        className="absolute inset-0 -z-20"
        style={{
          backgroundImage: `url(${hero.backgroundSrc})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 -z-10" />

      {/* Contenido */}
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl text-white">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            {hero.title}
          </h1>

          <p className="mt-6 text-lg md:text-xl">
            {hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
           <Button href={hero.primaryCTA.href}>
  {hero.primaryCTA.label}
</Button> 

            <Button
  href={hero.secondaryCTA.href}
  variant="secondary"
>
  {hero.secondaryCTA.label}
</Button>
          </div>
        </div>
      </div>
    </section>
  );
}