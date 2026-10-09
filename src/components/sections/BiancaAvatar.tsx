import Image from "next/image";

interface BiancaAvatarProps {
  width?: number;
  height?: number;
}

export default function BiancaAvatar({
  width = 72,
  height = 90,
}: BiancaAvatarProps) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-block",
        flexShrink: 0,
        width,
        height,
        borderRadius: "6px",
        overflow: "hidden",
        border: "1px solid rgba(196,165,116,0.35)",
        position: "relative",
      }}
    >
      <Image
        src="/images/watson-bianca-stage.jpg"
        alt=""
        fill
        sizes={`${width}px`}
        style={{ objectFit: "cover", objectPosition: "center 35%" }}
      />
    </span>
  );
}
