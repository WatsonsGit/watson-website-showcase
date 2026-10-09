interface ComingSoonBadgeProps {
  text?: string;
  className?: string;
}

export default function ComingSoonBadge({
  text = "Coming Soon",
  className = "",
}: ComingSoonBadgeProps) {
  return (
    <span
      className={`font-tech ${className}`}
      style={{
        fontSize: "8px",
        fontWeight: 400,
        textTransform: "uppercase",
        letterSpacing: "1px",
        color: "rgba(173, 80, 56, 0.5)",
        padding: "4px 8px",
        display: "inline-block",
      }}
    >
      {text}
    </span>
  );
}
