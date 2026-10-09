type MonogramSize = "sm" | "md" | "lg" | "xl";

interface MonogramProps {
  size?: MonogramSize;
  dark?: boolean;
  className?: string;
}

const sizeMap: Record<MonogramSize, number> = {
  sm: 16,
  md: 24,
  lg: 32,
  xl: 48,
};

export default function Monogram({
  size = "md",
  dark = false,
  className = "",
}: MonogramProps) {
  const fontSize = sizeMap[size];
  const barWidth = Math.round(fontSize * 0.85);

  return (
    <div className={`inline-flex flex-col items-center ${className}`}>
      <div
        className="font-display"
        style={{
          fontSize: `${fontSize}px`,
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: "-0.02em",
        }}
        aria-label="Watson Saintsulne"
      >
        <span style={{ color: dark ? "var(--parchment)" : "var(--charcoal)" }}>
          W
        </span>
        <span style={{ color: "var(--ember)" }}>S</span>
      </div>
      <div
        style={{
          width: `${barWidth}px`,
          height: "1.5px",
          background: "linear-gradient(135deg, #AD5038, #C4A574)",
          marginTop: "2px",
          borderRadius: "1px",
        }}
        aria-hidden="true"
      />
    </div>
  );
}
