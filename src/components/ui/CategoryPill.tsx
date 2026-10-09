type Category =
  | "faith-growth"
  | "ai-systems"
  | "take-action"
  | "philosophy"
  | "build-in-public"
  | "default";

interface CategoryPillProps {
  category: Category;
  text?: string;
  className?: string;
}

const categoryConfig: Record<Category, { color: string; label: string }> = {
  "faith-growth": { color: "#5C7A6B", label: "Faith & Growth" },
  "ai-systems": { color: "#4A5D6B", label: "AI & Systems" },
  "take-action": { color: "#AD5038", label: "Take Action" },
  "philosophy": { color: "#A88C5E", label: "Philosophy" },
  "build-in-public": { color: "#4A5D6B", label: "Build in Public" },
  "default": { color: "#AD5038", label: "All" },
};

export default function CategoryPill({
  category,
  text,
  className = "",
}: CategoryPillProps) {
  const { color, label } = categoryConfig[category];
  const displayText = text ?? label;

  return (
    <span
      className={`font-body inline-block ${className}`}
      style={{
        fontSize: "10px",
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "2px",
        color,
        backgroundColor: `${color}14`,
        border: `1px solid ${color}26`,
        borderRadius: "14px",
        padding: "4px 12px",
        lineHeight: 1.4,
      }}
    >
      {displayText}
    </span>
  );
}
