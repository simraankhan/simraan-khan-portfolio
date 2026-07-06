import { useGetCardsBySlugQuery } from "../api/cardApi";

export const useSkillData = () => {
  const { isFetching: isFetchingFrontend, data: frontendSkills } =
    useGetCardsBySlugQuery("frontend");
  const { isFetching: isFetchingBackend, data: backendSkills } =
    useGetCardsBySlugQuery("backend");
  const { isFetching: isFetchingDatabase, data: databaseSkills } =
    useGetCardsBySlugQuery("database");
  const { isFetching: isFetchingTools, data: toolsSkills } =
    useGetCardsBySlugQuery("tools");

  const categories = [
    { key: "frontend", label: "Frontend", color: "accent" },
    { key: "backend", label: "Backend", color: "accent-2" },
    { key: "database", label: "Database", color: "accent-3" },
    { key: "tools", label: "Tools", color: "accent" },
  ] as const;

  const colorMap = {
    accent: {
      pill: "bg-accent/10 text-accent border-accent/20 hover:bg-accent/20",
      label: "text-accent",
      bar: "from-accent to-accent/50",
    },
    "accent-2": {
      pill: "bg-accent-2/10 text-accent-2 border-accent-2/20 hover:bg-accent-2/20",
      label: "text-accent-2",
      bar: "from-accent-2 to-accent-2/50",
    },
    "accent-3": {
      pill: "bg-accent-3/10 text-accent-3 border-accent-3/20 hover:bg-accent-3/20",
      label: "text-accent-3",
      bar: "from-accent-3 to-accent-3/50",
    },
  };

  const allSkills = [
    ...(frontendSkills?.response?.data ?? []),
    ...(backendSkills?.response?.data ?? []),
    ...(databaseSkills?.response?.data ?? []),
    ...(toolsSkills?.response?.data ?? []),
  ].map((s) => ({
    category: s.cardCategory.slug,
    name: s.title,
    id: s.id,
  }));

  return {
    loading:
      isFetchingFrontend ||
      isFetchingBackend ||
      isFetchingDatabase ||
      isFetchingTools,
    skills: allSkills,
    categories,
    colorMap,
  };
};
