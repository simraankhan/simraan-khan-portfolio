import { useSelector } from "react-redux";
import { useGetCardsBySlugQuery } from "../api/cardApi";
import { profileApi } from "../api/profileApi";
import { useInView } from "../hooks/useInView";
import Loading from "./Loading";

export default function Achievements() {
  const { ref, inView } = useInView();

  const { isFetching, data } = useGetCardsBySlugQuery("achievements");

  if (isFetching) return <Loading />;

  const achievements = data?.response?.data?.map((c) => ({
    metric: c.title,
    id: c.id,
    label: c.description,
  }));

  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-2/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="font-mono text-accent text-sm mb-2">04. Impact</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-text">
            Achievements
          </h2>
        </div>

        {/* Metrics grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {achievements?.map((a, i) => (
            <MetricCard key={a.id} metric={a} index={i} />
          ))}
        </div>

        {/* Education */}
        <EducationCard />
      </div>
    </section>
  );
}

function MetricCard({
  metric,
  index,
}: {
  metric: {
    metric: string;
    id: string;
    label: string;
  };
  index: number;
}) {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`gradient-border rounded-2xl bg-surface p-6 text-center group transition-all duration-700 hover:scale-105 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <p className="font-display text-5xl font-bold gradient-text mb-2 group-hover:animate-glow">
        {metric.metric}
      </p>
      <p className="font-display text-lg font-semibold text-text mb-1">
        {metric.label}
      </p>
    </div>
  );
}

function EducationCard() {
  const { ref, inView } = useInView();
  const selectProfile = profileApi.endpoints.getProfile.select();
  const { data: profileData } = useSelector(selectProfile);

  if (!profileData?.response) return null;

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`gradient-border rounded-2xl bg-surface p-8 transition-all duration-700 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="flex flex-col md:flex-row md:items-center gap-6">
        {/* Icon */}
        <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6ee7f7"
            strokeWidth="1.5"
          >
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        </div>

        <div className="flex-1">
          <p className="font-mono text-accent text-xs mb-1 uppercase tracking-widest">
            Education
          </p>
          <h3 className="font-display text-xl font-semibold text-text mb-1">
            {profileData?.response?.education}
          </h3>
          <p className="text-muted">
            {profileData?.response?.educationInstitue} ·{" "}
            {profileData?.response?.educationCountry}
          </p>
        </div>
      </div>
    </div>
  );
}
