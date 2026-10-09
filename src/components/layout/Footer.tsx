import { Monogram, GradientBar } from "@/components/ui";

const connectLinks = [
  { label: "YouTube", href: "https://youtube.com/@watsonsaintsulne" },
  { label: "LinkedIn", href: "https://linkedin.com/in/watson-saintsulne" },
  { label: "X / Twitter", href: "https://x.com/imwatson_os" },
  { label: "Instagram", href: "https://instagram.com/i.m.watson" },
];

const ecosystemLinks = [
  { label: "Undivided Newsletter", href: "/undivided" },
  { label: "Dance With Watson", href: "/dance" },
  { label: "Edenville Labs", href: "/edenville" },
  { label: "Garden of Edenville", href: "/garden" },
];

const workLinks = [
  { label: "Discovery Call", href: "/edenville#book" },
  { label: "AI Consulting", href: "/edenville" },
  { label: "Speaking", href: "/speaking" },
  { label: "About Watson", href: "/about" },
];

interface LinkColumnProps {
  title: string;
  links: { label: string; href: string }[];
}

function LinkColumn({ title, links }: LinkColumnProps) {
  return (
    <div>
      <h4
        className="font-body text-[10px] font-semibold uppercase tracking-[2px] mb-4"
        style={{ color: "var(--ember-light)" }}
      >
        {title}
      </h4>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className="font-body text-[13px] block mb-2 no-underline transition-colors duration-200 cursor-pointer"
          style={{ color: "#777" }}
          target={link.href.startsWith("http") ? "_blank" : undefined}
          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "var(--dark-bg)",
        padding: "64px 24px 40px",
        borderTop: "1px solid var(--dark-border)",
      }}
    >
      <div className="mx-auto" style={{ maxWidth: "960px" }}>
        {/* Top section */}
        <div className="flex flex-col md:flex-row md:justify-between gap-10 md:gap-0">
          {/* Left — Monogram + tagline */}
          <div className="flex flex-col gap-3">
            <Monogram size="md" dark />
            <p
              className="font-tagline italic"
              style={{ fontSize: "14px", color: "var(--gold-light)" }}
            >
              Division Dilutes. Clarity Compounds.
            </p>
          </div>

          {/* Right — Link columns */}
          <div className="flex flex-col sm:flex-row gap-10 sm:gap-12">
            <LinkColumn title="Connect" links={connectLinks} />
            <LinkColumn title="Ecosystem" links={ecosystemLinks} />
            <LinkColumn title="Work With Me" links={workLinks} />
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 mb-6">
          <GradientBar width="100%" height={1} className="opacity-30" />
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
          <span className="font-tech text-[9px]" style={{ color: "#555" }}>
            &copy; 2026 Watson Saintsulne &middot; Edenville Labs LLC &middot;
            Philadelphia, PA
          </span>
          <span className="font-tech text-[9px]" style={{ color: "#444" }}>
            Built by one. Backed by systems.
          </span>
        </div>
      </div>
    </footer>
  );
}
