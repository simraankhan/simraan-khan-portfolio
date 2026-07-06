import { useGetExperiencesQuery } from "../api/experienceApi";
import { useInView } from "../hooks/useInView";
import Loading from "./Loading";

export default function Experience() {
  const { ref, inView } = useInView();

  const { isFetching, data: experienceData } = useGetExperiencesQuery();

  if (isFetching) return <Loading />;

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section heading */}
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="font-mono text-accent text-sm mb-2">02. Experience</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-text">
            Work History
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-accent-2/30 to-transparent hidden md:block" />

          <div className="space-y-12">
            {experienceData?.response?.data.map((exp, index) => (
              <ExperienceCard key={exp.id} exp={exp} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ exp, index }: { exp: Experience; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`md:pl-20 relative transition-all duration-700 ${
        inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Dot on timeline */}
      <div
        className={`absolute left-0 md:left-8 top-2 w-3 h-3 rounded-full border-2 -translate-x-1/2 hidden md:block transition-colors ${
          exp.isCurrent
            ? "border-accent bg-accent shadow-[0_0_12px_rgba(110,231,247,0.6)]"
            : "border-border bg-surface"
        }`}
      />

      <div
        className={`gradient-border rounded-2xl bg-surface p-6 lg:p-8 hover:bg-surface/80 transition-all duration-300 group`}
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-display text-xl font-semibold text-text group-hover:text-accent transition-colors">
                {exp.role}
              </h3>
              {exp.isCurrent && (
                <span className="px-2 py-0.5 text-xs font-mono bg-accent/15 text-accent border border-accent/30 rounded-full">
                  Current
                </span>
              )}
            </div>
            <p className="text-accent-2 font-medium">{exp.company}</p>
            <p className="text-muted text-sm font-mono">{exp.country}</p>
          </div>
          <span className="font-mono text-sm text-muted bg-bg/60 px-3 py-1.5 rounded-full border border-border whitespace-nowrap">
            {`${new Date(exp.startDate).getFullYear()} - ${exp.endDate ? new Date(exp.endDate).getFullYear() : "Present"}`}
          </span>
        </div>

        <ul className="space-y-3">
          {exp.responsibilities.map((point) => (
            <li
              key={point.id}
              className="flex gap-3 text-muted leading-relaxed"
            >
              <span className="text-accent mt-1.5 shrink-0">▸</span>
              <span>{point.content}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
