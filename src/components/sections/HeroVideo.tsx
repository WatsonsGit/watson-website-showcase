"use client";

import { useRef, useState } from "react";
import { CornerAccent } from "@/components/ui";

interface HeroVideoProps {
  src: string;
  poster: string;
  alt: string;
}

export default function HeroVideo({ src, poster, alt }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);

  const unmute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    void v.play().catch(() => {});
    setMuted(false);
    setHasInteracted(true);
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    setHasInteracted(true);
  };

  const handleSurfaceTap = () => {
    if (!hasInteracted) unmute();
  };

  return (
    <div
      className="relative w-full"
      style={{
        aspectRatio: "3 / 4",
        maxHeight: "640px",
        borderRadius: "4px",
        overflow: "hidden",
        backgroundColor: "var(--charcoal)",
        cursor: hasInteracted ? "default" : "pointer",
      }}
      onClick={handleSurfaceTap}
      role={hasInteracted ? undefined : "button"}
      aria-label={hasInteracted ? undefined : "Tap to unmute video"}
    >
      <CornerAccent position="top-left" size={28} />
      <CornerAccent position="top-right" size={28} />
      <CornerAccent position="bottom-left" size={28} />
      <CornerAccent position="bottom-right" size={28} />

      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          pointerEvents: "none",
        }}
      />

      {/* Tap-for-sound overlay (first-time prompt) */}
      <div
        aria-hidden={hasInteracted}
        className="font-body"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "12px 20px",
          borderRadius: "999px",
          background: "rgba(24,24,24,0.72)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          border: "1px solid rgba(196,165,116,0.55)",
          color: "var(--gold-light)",
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "2.5px",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          opacity: hasInteracted ? 0 : 1,
          visibility: hasInteracted ? "hidden" : "visible",
          transition: "opacity 400ms ease, visibility 0s linear 400ms",
          animation: hasInteracted ? "none" : "chip-pulse 2.4s ease-in-out infinite",
          boxShadow: "0 4px 24px rgba(0,0,0,0.35)",
        }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
        Tap for sound
      </div>

      {/* Persistent mute toggle (always available; visually subdued until interacted) */}
      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? "Unmute video" : "Mute video"}
        aria-pressed={!muted}
        className="absolute font-body"
        style={{
          bottom: "16px",
          right: "16px",
          width: "44px",
          height: "44px",
          borderRadius: "50%",
          background: "rgba(24,24,24,0.72)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          border: "1px solid rgba(196,165,116,0.4)",
          color: "var(--gold-light)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          transition: "transform 200ms ease, opacity 300ms ease, background 200ms ease",
          padding: 0,
          opacity: hasInteracted ? 1 : 0.55,
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.transform = "scale(1.06)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.transform = "scale(1)";
        }}
      >
        {muted ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 5L6 9H2v6h4l5 4V5z" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 5L6 9H2v6h4l5 4V5z" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </svg>
        )}
      </button>
    </div>
  );
}
