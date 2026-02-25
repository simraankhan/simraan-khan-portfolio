import { skills } from '../data/portfolio';
import { useInView } from '../hooks/useInView';

const categories = [
  { key: 'frontend', label: 'Frontend', color: 'accent' },
  { key: 'backend', label: 'Backend', color: 'accent-2' },
  { key: 'database', label: 'Database', color: 'accent-3' },
  { key: 'tools', label: 'Tools', color: 'accent' },
] as const;

const colorMap = {
  accent: {
    pill: 'bg-accent/10 text-accent border-accent/20 hover:bg-accent/20',
    label: 'text-accent',
    bar: 'from-accent to-accent/50',
  },
  'accent-2': {
    pill: 'bg-accent-2/10 text-accent-2 border-accent-2/20 hover:bg-accent-2/20',
    label: 'text-accent-2',
    bar: 'from-accent-2 to-accent-2/50',
  },
  'accent-3': {
    pill: 'bg-accent-3/10 text-accent-3 border-accent-3/20 hover:bg-accent-3/20',
    label: 'text-accent-3',
    bar: 'from-accent-3 to-accent-3/50',
  },
};

export default function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="skills" className="py-24 relative">
      {/* Subtle BG accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface/0 via-surface/40 to-surface/0 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="font-mono text-accent text-sm mb-2">03. Skills</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-text">
            Tech Stack
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((cat, ci) => {
            const filtered = skills.filter((s) => s.category === cat.key);
            const colors = colorMap[cat.color];
            return (
              <CategoryCard
                key={cat.key}
                label={cat.label}
                skills={filtered}
                colors={colors}
                delay={ci * 100}
              />
            );
          })}
        </div>

        {/* All skills cloud */}
        <AllSkillsCloud />
      </div>
    </section>
  );
}

function CategoryCard({
  label,
  skills: catSkills,
  colors,
  delay,
}: {
  label: string;
  skills: typeof skills;
  colors: { pill: string; label: string; bar: string };
  delay: number;
}) {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`gradient-border rounded-2xl bg-surface p-6 transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <h3 className={`font-display text-lg font-semibold mb-4 ${colors.label}`}>{label}</h3>
      <div className="flex flex-wrap gap-2">
        {catSkills.map((skill) => (
          <span
            key={skill.name}
            className={`px-3 py-1.5 rounded-lg text-sm font-mono border transition-all duration-200 cursor-default ${colors.pill}`}
          >
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}

function AllSkillsCloud() {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`mt-12 p-8 rounded-2xl border border-border bg-surface/40 transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <p className="font-mono text-muted text-sm mb-6 text-center">All Technologies</p>
      <div className="flex flex-wrap gap-3 justify-center">
        {skills.map((skill, i) => (
          <span
            key={skill.name}
            className="px-4 py-2 rounded-full text-sm font-mono text-text/70 border border-border hover:border-accent/40 hover:text-accent transition-all duration-200 cursor-default"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}
