import { experiences } from "@/content/experiences";
export default function Experience() {
  return (
    <section
      id="experiences"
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
            La Experiencia
          </span>

          <h2
            className="
              mt-4
              text-4xl
              font-bold
              md:text-5xl
            "
          >
            Mucho más que una vista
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
            Cada visita combina paisaje,
            gastronomía y momentos memorables.
          </p>
        </div>

        <div
  className="
    mt-16
    grid
    gap-6
    md:grid-cols-2
    lg:grid-cols-4
  "
>
  {experiences.map((experience) => (
    <article
      key={experience.id}
      className="
        rounded-3xl
        bg-white
        p-8
        border
        border-stone-200
        transition
        duration-300
        hover:-translate-y-2
        hover:shadow-xl
      "
    >
      <h3
        className="
          text-2xl
          font-semibold
        "
      >
        {experience.title}
      </h3>

      <p
        className="
          mt-4
          text-gray-600
          leading-relaxed
        "
      >
        {experience.description}
      </p>
    </article>
  ))}
</div>
        </div>
    </section>
  );
}