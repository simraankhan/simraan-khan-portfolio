import { useEffect, useState } from "react";
import { useGetHeroData } from "../hooks/useHeroData";
import Loading from "./Loading";

const socket = new WebSocket(import.meta.env.VITE_WEBSOCKET_URL);

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const [liveVisitCount, setLiveVisitCount] = useState(0);

  const { loading, personalInfo } = useGetHeroData();

  useEffect(() => {
    socket.onopen = () => {
      console.log("ws connected");
      socket.send(
        JSON.stringify({
          event: "broadcast-frontend-visit",
        }),
      );
    };
    socket.onmessage = (event) => {
      const message = event.data ? JSON.parse(event.data) : null;
      console.log("ws message", message);
      if (message?.type === "broadcast-frontend-visit") {
        setLiveVisitCount(Number(message.visitCount));
      }
    };

    socket.onclose = () => {
      console.log("ws disconnected");
    };
  }, [socket]);

  useEffect(() => {
    if (!personalInfo?.roles) return;

    const current = personalInfo?.roles[roleIndex];
    if (typing) {
      if (displayed.length < current.length) {
        const t = setTimeout(
          () => setDisplayed(current.slice(0, displayed.length + 1)),
          60,
        );
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
        return () => clearTimeout(t);
      } else {
        setRoleIndex((i) => (i + 1) % personalInfo?.roles!.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIndex, personalInfo?.roles]);

  if (loading) return <Loading />;

  const isShowOpenForWork =
    import.meta.env.VITE_IS_SHOW_OPEN_FOR_VACANCY === "1";
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(110,231,247,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(110,231,247,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />

      {/* Gradient blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-accent/5 blur-[120px] animate-float" />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent-2/5 blur-[100px] animate-float"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute top-1/2 right-1/3 w-60 h-60 rounded-full bg-accent-3/4 blur-[80px] animate-float"
        style={{ animationDelay: "4s" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            {isShowOpenForWork && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 border border-accent/20 rounded-full bg-accent/5 text-accent font-mono text-xs animate-fade-up">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                Available for opportunities · {personalInfo?.location}
              </div>
            )}
            <br />

            {!!liveVisitCount && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 border border-green-400/20 rounded-full bg-accent/5 text-green-500 font-mono text-xs animate-fade-up">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Live profile view · {liveVisitCount}
              </div>
            )}

            <h1 className="font-display text-3xl lg:text-5xl font-bold leading-[1.05] mb-6 animate-fade-up animate-delay-100 opacity-0-init">
              <span className="text-text">{personalInfo.name}</span>
            </h1>

            <div className="flex items-center gap-3 mb-6 font-mono text-xl text-accent animate-fade-up animate-delay-200 opacity-0-init h-8">
              <span>{displayed}</span>
              <span className="w-0.5 h-6 bg-accent animate-pulse" />
            </div>

            <p className="text-muted text-lg text-justify leading-relaxed mb-8 max-w-prose animate-fade-up animate-delay-300 opacity-0-init">
              {personalInfo.about}
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-up animate-delay-400 opacity-0-init">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-bg font-display font-semibold rounded hover:bg-accent/90 transition-all duration-200 hover:shadow-[0_0_30px_rgba(110,231,247,0.3)]"
              >
                Get in Touch
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border text-text font-display font-semibold rounded hover:border-accent/40 hover:text-accent transition-all duration-200"
              >
                View Work
              </a>
            </div>

            {/* Quick links */}
            <div className="flex items-center gap-6 mt-8 animate-fade-up animate-delay-500 opacity-0-init">
              <a
                href={personalInfo?.socialLinks?.["LinkedIn"]}
                target="_blank"
                rel="noreferrer"
                className="text-muted hover:text-accent transition-colors"
                aria-label="LinkedIn"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href={personalInfo?.socialLinks?.["Github"]}
                target="_blank"
                rel="noreferrer"
                className="text-muted hover:text-accent transition-colors"
                aria-label="GitHub"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
              </a>
              <a
                href={personalInfo?.socialLinks?.["Email"]}
                className="text-muted hover:text-accent transition-colors"
                aria-label="Email"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Stats card */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Floating profile card */}
              <div className="gradient-border rounded-2xl bg-surface p-8 animate-float">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent via-accent-2 to-accent-3 flex items-center justify-center text-bg font-display font-bold text-xl">
                    SK
                  </div>
                  <div>
                    <p className="font-display font-semibold text-text">
                      {personalInfo.name}
                    </p>
                    <p className="text-muted text-sm font-mono">
                      @simraan-khan
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      icon: "📍",
                      label: "Location",
                      value: personalInfo?.location,
                    },
                    {
                      icon: "💼",
                      label: "Experience",
                      value: `${personalInfo?.experience ?? "6"} Years`,
                    },
                    {
                      icon: "🎓",
                      label: "Education",
                      value: personalInfo?.education,
                    },
                    {
                      icon: "🌐",
                      label: "Status",
                      value: personalInfo?.visaStatus,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 p-3 rounded-lg bg-bg/60"
                    >
                      <span className="text-lg">{item.icon}</span>
                      <div>
                        <p className="text-muted text-xs font-mono">
                          {item.label}
                        </p>
                        <p className="text-text text-sm font-medium">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech stack pills */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {personalInfo?.topSkills?.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full text-xs font-mono bg-accent/10 text-accent border border-accent/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative ring */}
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full border border-accent/10 animate-spin-slow" />
              <div
                className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full border border-accent-2/10 animate-spin-slow"
                style={{ animationDirection: "reverse" }}
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted animate-fade-up animate-delay-700 opacity-0-init">
          <span className="font-mono text-xs">scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-muted/60 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}
