import { useRef } from 'react';
import { experiences } from '../data/portfolio';
import { useInView } from '../hooks/useInView';

export default function Experience() {
  const { ref, inView } = useInView();

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section heading */}
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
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
            {experiences.map((exp, i) => (
              <ExperienceCard key={i} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`md:pl-20 relative transition-all duration-700 ${
        inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Dot on timeline */}
      <div className={`absolute left-0 md:left-8 top-2 w-3 h-3 rounded-full border-2 -translate-x-1/2 hidden md:block transition-colors ${
        exp.current ? 'border-accent bg-accent shadow-[0_0_12px_rgba(110,231,247,0.6)]' : 'border-border bg-surface'
      }`} />

      <div className={`gradient-border rounded-2xl bg-surface p-6 lg:p-8 hover:bg-surface/80 transition-all duration-300 group`}>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-display text-xl font-semibold text-text group-hover:text-accent transition-colors">
                {exp.title}
              </h3>
              {exp.current && (
                <span className="px-2 py-0.5 text-xs font-mono bg-accent/15 text-accent border border-accent/30 rounded-full">
                  Current
                </span>
              )}
            </div>
            <p className="text-accent-2 font-medium">{exp.company}</p>
            <p className="text-muted text-sm font-mono">{exp.location}</p>
          </div>
          <span className="font-mono text-sm text-muted bg-bg/60 px-3 py-1.5 rounded-full border border-border whitespace-nowrap">
            {exp.period}
          </span>
        </div>

        <ul className="space-y-3">
          {exp.points.map((point, j) => (
            <li key={j} className="flex gap-3 text-muted leading-relaxed">
              <span className="text-accent mt-1.5 shrink-0">▸</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
