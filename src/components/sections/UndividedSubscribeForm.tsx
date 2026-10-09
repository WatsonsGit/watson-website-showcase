"use client";

import { useState, type FormEvent } from "react";
import { CTAButton } from "@/components/ui";

export default function UndividedSubscribeForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        setError(data.message || "Something went wrong.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    }
  };

  if (submitted) {
    return (
      <div
        className="font-body text-center"
        style={{
          fontSize: "14px",
          color: "var(--sage)",
          padding: "16px 0",
        }}
      >
        Thanks for subscribing! Check your inbox on Tuesday.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div
        className="flex items-center justify-center"
        style={{ gap: "8px", maxWidth: "420px", margin: "0 auto" }}
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="font-body flex-1"
          style={{
            padding: "14px 16px",
            borderRadius: "6px",
            border: "1px solid var(--parchment)",
            backgroundColor: "#fff",
            fontSize: "14px",
            color: "var(--charcoal)",
            outline: "none",
            transition: "border-color 200ms ease",
          }}
        />
        <CTAButton variant="ember">Subscribe</CTAButton>
      </div>
      {error && (
        <p
          className="font-body text-center"
          style={{ fontSize: "12px", color: "var(--ember)", marginTop: "8px" }}
        >
          {error}
        </p>
      )}
      <p
        className="font-body text-center"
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
