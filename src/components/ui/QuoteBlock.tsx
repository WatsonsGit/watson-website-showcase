interface QuoteBlockProps {
  text: string;
  attribution?: string;
  role?: string;
  className?: string;
}

export default function QuoteBlock({
  text,
  attribution,
  role,
  className = "",
}: QuoteBlockProps) {
  return (
    <blockquote
      className={`font-display ${className}`}
      style={{
        backgroundColor: "var(--warm-white)",
        borderRadius: "8px",
        padding: "24px",
        borderLeft: "4px solid",
        borderImage: "linear-gradient(to bottom, #AD5038, #C4A574) 1",
      }}
    >
      <p
        style={{
          fontSize: "16px",
          fontWeight: 500,
          fontStyle: "italic",
          color: "var(--charcoal)",
          lineHeight: 1.8,
          margin: 0,
        }}
      >
        {text}
      </p>
      {attribution && (
        <footer
          className="font-body"
          style={{
            fontSize: "13px",
            color: "#999",
            marginTop: "16px",
          }}
        >
          — {attribution}
          {role && `, ${role}`}
        </footer>
      )}
    </blockquote>
  );
}
