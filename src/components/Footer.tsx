import { personalInfo } from "../data/portfolio";

export default function Footer() {
  const isOpenForWork = import.meta.env.VITE_IS_SHOW_OPEN_FOR_VACANCY === "1";
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-muted text-sm">
          © {new Date().getFullYear()} · Designed & Built by{" "}
          <span className="text-accent">{personalInfo.name}</span>
        </p>
        {isOpenForWork && (
          <div className="flex items-center gap-2 font-mono text-xs text-muted">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span>Available for new opportunities</span>
          </div>
        )}
      </div>
    </footer>
  );
}
