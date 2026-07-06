import { useState } from "react";
import { personalInfo } from "../data/portfolio";
import { useInView } from "../hooks/useInView";
import { socialLinkApi } from "../api/socialLinkApi";
import { useSelector } from "react-redux";

export default function Contact() {
  const { ref, inView } = useInView();
  const [copied, setCopied] = useState(false);

  const selectSocialLinks = socialLinkApi.endpoints.getSocialLinks.select();

  const { data } = useSelector(selectSocialLinks);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!data?.response?.data) return null;

  const socialLinks = data.response.data.reduce((acc, curr) => {
    acc[curr.platform] = curr.url;
    return acc;
  }, {} as any);

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="font-mono text-accent text-sm mb-2">05. Contact</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-text mb-4">
            Let's Connect
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Open to exciting opportunities in Dubai and globally. Feel free to
            reach out for collaborations or just a chat.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Contact cards */}
          {[
            {
              icon: (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7" />
                </svg>
              ),
              label: "Email",
              value: socialLinks["Email"]?.replace("mailto:", ""),
              action: copyEmail,
              actionLabel: copied ? "✓ Copied!" : "Copy",
              href: `${socialLinks?.["Email"]}`,
            },
            {
              icon: (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .13h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
              ),
              label: "Phone",
              value: personalInfo.phone,
              action: () => window.open(socialLinks?.["Phone"]),
              actionLabel: "Call",
              href: socialLinks?.["Phone"],
            },
          ].map((item, i) => (
            <ContactCard key={i} item={item} delay={i * 100} />
          ))}

          {/* LinkedIn */}
          <a
            href={socialLinks?.["LinkedIn"]}
            target="_blank"
            rel="noreferrer"
            className="gradient-border rounded-2xl bg-surface p-6 flex items-center gap-4 hover:bg-surface/80 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-xl bg-accent-2/10 border border-accent-2/20 flex items-center justify-center text-accent-2 group-hover:scale-110 transition-transform">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </div>
            <div>
              <p className="text-muted text-xs font-mono mb-0.5">LinkedIn</p>
              <p className="text-text font-medium">@simraan-khan</p>
            </div>
            <svg
              className="ml-auto text-muted group-hover:text-accent-2 transition-colors"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>

          {/* GitHub */}
          <a
            href={socialLinks?.["Github"]}
            target="_blank"
            rel="noreferrer"
            className="gradient-border rounded-2xl bg-surface p-6 flex items-center gap-4 hover:bg-surface/80 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-xl bg-accent-3/10 border border-accent-3/20 flex items-center justify-center text-accent-3 group-hover:scale-110 transition-transform">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </div>
            <div>
              <p className="text-muted text-xs font-mono mb-0.5">GitHub</p>
              <p className="text-text font-medium">@simraankhan</p>
            </div>
            <svg
              className="ml-auto text-muted group-hover:text-accent-3 transition-colors"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  item,
  delay,
}: {
  item: {
    icon: React.ReactNode;
    label: string;
    value: string;
    action: () => void;
    actionLabel: string;
    href: string;
  };
  delay: number;
}) {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`gradient-border rounded-2xl bg-surface p-6 transition-all duration-700 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
          {item.icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-muted text-xs font-mono mb-1">{item.label}</p>
          <p className="text-text font-medium truncate">{item.value}</p>
        </div>
        <button
          onClick={item.action}
          className="text-xs font-mono text-accent hover:text-accent/80 transition-colors border border-accent/20 hover:border-accent/40 px-2 py-1 rounded"
        >
          {item.actionLabel}
        </button>
      </div>
    </div>
  );
}
