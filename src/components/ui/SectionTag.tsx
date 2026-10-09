interface SectionTagProps {
  label: string;
  light?: boolean;
  className?: string;
}

export default function SectionTag({
  label,
  light = false,
  className = "",
}: SectionTagProps) {
  return (
    <div
      className={`flex items-center gap-[10px] mb-3 ${className}`}
      aria-label={label}
    >
      <div
        className="w-[3px] h-[22px] rounded-full"
        style={{ background: "linear-gradient(to bottom, #AD5038, #C4A574)" }}
        aria-hidden="true"
      />
      <span
        className="font-body"
        style={{
          fontSize: "10px",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "2px",
          color: light ? "var(--ember-light)" : "var(--ember)",
        }}
      >
        {label}
      </span>
    </div>
  );
}
