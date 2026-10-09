"use client";

import { type ReactNode, type MouseEventHandler } from "react";

type Variant = "ember" | "gradient" | "outline" | "outlineLight" | "dark";

interface CTAButtonProps {
  variant: Variant;
  children: ReactNode;
  href?: string;
  disabled?: boolean;
  className?: string;
  target?: string;
  rel?: string;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
}

const variantStyles: Record<Variant, React.CSSProperties> = {
  ember: {
    backgroundColor: "#AD5038",
    color: "#FFFFFF",
    boxShadow: "0 4px 20px rgba(173,80,56,0.3)",
    border: "none",
  },
  gradient: {
    background: "linear-gradient(135deg, #AD5038, #C4A574)",
    color: "#FFFFFF",
    boxShadow: "0 4px 20px rgba(173,80,56,0.3)",
    border: "none",
  },
  outline: {
    backgroundColor: "transparent",
    color: "#AD5038",
    border: "1.5px solid #AD5038",
    boxShadow: "none",
  },
  outlineLight: {
    backgroundColor: "transparent",
    color: "#FAF9F6",
    border: "1.5px solid #C4694F",
    boxShadow: "none",
  },
  dark: {
    backgroundColor: "#2A2A2A",
    color: "#FFFFFF",
    boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
    border: "none",
  },
};

const baseStyles: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  fontWeight: 600,
  fontSize: "12px",
  textTransform: "uppercase",
  letterSpacing: "1.2px",
  padding: "14px 32px",
  borderRadius: "6px",
  transition: "all 0.3s ease",
  cursor: "pointer",
  display: "inline-block",
  textDecoration: "none",
  textAlign: "center",
};

export default function CTAButton({
  variant,
  children,
  href,
  disabled = false,
  className = "",
  target,
  rel,
  onClick,
}: CTAButtonProps) {
  const combinedStyles: React.CSSProperties = {
    ...baseStyles,
    ...variantStyles[variant],
    ...(disabled ? { opacity: 0.5, cursor: "not-allowed", pointerEvents: "none" as const } : {}),
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    if (!disabled) {
      (e.currentTarget as HTMLElement).style.transform = "scale(1.02)";
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    (e.currentTarget as HTMLElement).style.transform = "scale(1)";
  };

  if (href && !disabled) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={`font-body ${className}`}
        style={combinedStyles}
        onClick={onClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={`font-body ${className}`}
      style={combinedStyles}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      type="button"
    >
      {children}
    </button>
  );
}
