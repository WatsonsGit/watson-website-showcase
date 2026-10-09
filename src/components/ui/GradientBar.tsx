interface GradientBarProps {
  width?: string;
  height?: number;
  className?: string;
}

export default function GradientBar({
  width = "100%",
  height = 2,
  className = "",
}: GradientBarProps) {
  return (
    <div
      className={className}
      style={{
        width,
        height: `${height}px`,
        background: "linear-gradient(135deg, #AD5038, #C4A574)",
        borderRadius: "1px",
      }}
      aria-hidden="true"
    />
  );
}
