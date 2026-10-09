interface StatCardProps {
  value: string;
  label: string;
  className?: string;
}

export default function StatCard({
  value,
  label,
  className = "",
}: StatCardProps) {
  return (
    <div
      className={`flex flex-col items-center ${className}`}
    >
      <span
        className="font-body gradient-text"
        style={{
          fontSize: "28px",
          fontWeight: 700,
          lineHeight: 1.2,
        }}
      >
        {value}
      </span>
      <span
        className="font-tech"
        style={{
          fontSize: "9px",
          fontWeight: 400,
          textTransform: "uppercase",
          letterSpacing: "1.5px",
          color: "#999",
          marginTop: "6px",
        }}
      >
        {label}
      </span>
    </div>
  );
}
