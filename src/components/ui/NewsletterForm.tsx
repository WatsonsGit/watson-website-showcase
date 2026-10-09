"use client";

import { useState, type FormEvent } from "react";
import { CTAButton } from "@/components/ui";

type Variant = "full" | "compact" | "inline";

interface NewsletterFormProps {
  variant?: Variant;
  className?: string;
}

const inputBaseStyles: React.CSSProperties = {
  fontFamily: "var(--font-body)",
  fontSize: "14px",
  border: "1px solid var(--parchment)",
  borderRadius: "6px",
  backgroundColor: "var(--cream)",
  color: "var(--charcoal)",
  outline: "none",
  transition: "border-color 200ms ease",
};

export default function NewsletterForm({
  variant = "full",
  className = "",
}: NewsletterFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className={`font-body ${className}`}
        style={{
          fontSize: "14px",
          color: "var(--sage)",
          padding: "16px 0",
        }}
      >
        Thanks for subscribing!
      </div>
    );
  }

  if (variant === "full") {
    return (
      <form onSubmit={handleSubmit} className={className}>
        <input
          type="email"
          required
          placeholder="you@example.com"
          className="font-body w-full"
          style={{
            ...inputBaseStyles,
            height: "48px",
            padding: "0 16px",
          }}
        />
        <div style={{ marginTop: "12px" }}>
          <CTAButton variant="gradient">Subscribe</CTAButton>
        </div>
        <p
          className="font-body"
          style={{
            fontSize: "11px",
            color: "#bbb",
            marginTop: "12px",
          }}
        >
          Free forever &middot; No spam &middot; Unsubscribe anytime
        </p>
      </form>
    );
  }

  if (variant === "compact") {
    return (
      <form
        onSubmit={handleSubmit}
        className={`flex items-center gap-2 ${className}`}
      >
        <input
          type="email"
          required
          placeholder="you@example.com"
          className="font-body flex-1"
          style={{
            ...inputBaseStyles,
            height: "40px",
            padding: "0 14px",
          }}
        />
        <CTAButton variant="gradient">Subscribe</CTAButton>
      </form>
    );
  }

  /* inline variant */
  return (
    <form
      onSubmit={handleSubmit}
      className={`flex items-center justify-center gap-2 ${className}`}
    >
      <input
        type="email"
        required
        placeholder="you@example.com"
        className="font-body flex-1"
        style={{
          ...inputBaseStyles,
          height: "40px",
          padding: "0 14px",
        }}
      />
      <CTAButton variant="gradient">Subscribe</CTAButton>
    </form>
  );
}
