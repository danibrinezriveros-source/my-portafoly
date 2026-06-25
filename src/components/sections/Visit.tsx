import { visitInfo } from "@/content/visit";

export default function Visit() {
  return (
    <section
      id="visit"
      className="py-24 lg:py-32"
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
            Planea tu visita
          </span>

          <h2
            className="
              mt-4
              text-4xl
              font-bold
              md:text-5xl
            "
          >
            Todo lo que necesitas saber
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
            Encuentra la información esencial para disfrutar tu visita al Mirador La Cruz.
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
          {visitInfo.map((item) => (
            <article
              key={item.title}
              className="
                rounded-3xl
                border
                border-gray-200
                p-8
              "
            >
              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>

              <p className="mt-3 text-gray-600">
                {item.value}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#"
            className="
              inline-flex
              items-center
              rounded-full
              bg-[#7A1E1E]
              px-8
              py-4
              text-white
              font-medium
            "
          >
            Cómo llegar
          </a>
        </div>
      </div>
    </section>
  );
}