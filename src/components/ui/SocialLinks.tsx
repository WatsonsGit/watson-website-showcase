interface SocialLinksProps {
  variant?: "horizontal" | "vertical";
  className?: string;
}

const links = [
  { label: "YouTube", href: "https://youtube.com/@watsonsaintsulne" },
  { label: "X", href: "https://x.com/imwatson_os" },
  { label: "Instagram", href: "https://instagram.com/i.m.watson" },
  { label: "LinkedIn", href: "https://linkedin.com/in/watson-saintsulne" },
];

export default function SocialLinks({
  variant = "horizontal",
  className = "",
}: SocialLinksProps) {
  const isVertical = variant === "vertical";

  return (
    <div
      className={`flex ${isVertical ? "flex-col gap-3" : "flex-row gap-4"} ${className}`}
    >
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-body text-[11px] font-medium text-ember hover:text-ember-light no-underline transition-colors duration-200"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}
