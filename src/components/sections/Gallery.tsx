import Image from "next/image";
import { gallery } from "@/content/gallery";

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-[#F5F1E8] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span
            className="
              text-sm
              uppercase
              tracking-[0.2em]
              text-[#7A1E1E]
            "
          >
            La Vista
          </span>

          <h2
            className="
              mt-4
              text-4xl
              font-bold
              md:text-5xl
            "
          >
            Un lugar para contemplar
          </h2>

          <p
            className="
              mt-6
              mx-auto
              max-w-2xl
              text-lg
              text-gray-600
            "
          >
            Cada rincón ofrece una nueva perspectiva de Granada y sus montañas.
          </p>
        </div>

        <div
          className="
            mt-16
            grid
            gap-6
            md:grid-cols-2
            lg:grid-cols-3
          "
        >
          {gallery.map((item) => (
            <div
              key={item.id}
              className="
                overflow-hidden
                rounded-3xl
                shadow-lg
                transition-all
                duration-300
                hover:shadow-xl
              "
            >
              <Image
                src={item.image}
                alt={item.alt}
                width={800}
                height={600}
                className="
                  h-80
                  w-full
                  object-cover
                  transition
                  duration-500
                  hover:scale-105
                "
              />

              <div className="bg-white p-6">
                <h3 className="text-xl font-semibold">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}