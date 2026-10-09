type Position = "top-left" | "top-right" | "bottom-left" | "bottom-right";

interface CornerAccentProps {
  position: Position;
  size?: number;
  dark?: boolean;
  className?: string;
}

const positionStyles: Record<Position, React.CSSProperties> = {
  "top-left": { top: 0, left: 0, borderTop: "1.5px solid #AD5038", borderLeft: "1.5px solid #AD5038" },
  "top-right": { top: 0, right: 0, borderTop: "1.5px solid #AD5038", borderRight: "1.5px solid #AD5038" },
  "bottom-left": { bottom: 0, left: 0, borderBottom: "1.5px solid #AD5038", borderLeft: "1.5px solid #AD5038" },
  "bottom-right": { bottom: 0, right: 0, borderBottom: "1.5px solid #AD5038", borderRight: "1.5px solid #AD5038" },
};

export default function CornerAccent({
  position,
  size = 24,
  dark = false,
  className = "",
}: CornerAccentProps) {
  return (
    <div
      className={`absolute ${className}`}
      style={{
        ...positionStyles[position],
        width: `${size}px`,
        height: `${size}px`,
        opacity: dark ? 0.14 : 0.2,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    />
  );
}
