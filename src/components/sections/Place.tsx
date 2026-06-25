import Image from "next/image";
import { place } from "@/content/place";

export default function Place() {
  return (
    <section
      id="place"
      className="py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div
          className="
            grid
            gap-12
            items-center
            lg:grid-cols-2
          "
        >
          {/* Imagen */}
          <div>
            <Image
              src={place.image}
              alt={place.title}
              width={1200}
              height={800}
              className="
                w-full
                rounded-3xl
                object-cover
              "
            />
          </div>

          {/* Contenido */}
          <div>
            <span
              className="
                text-sm
                uppercase
                tracking-[0.2em]
                text-[#7A1E1E]
              "
            >
              El Lugar
            </span>

            <h2
              className="
                mt-4
                text-4xl
                font-bold
                leading-tight
                md:text-5xl
              "
            >
              {place.title}
            </h2>

            <p
              className="
                mt-6
                text-lg
                leading-relaxed
                text-gray-600
              "
            >
              {place.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}