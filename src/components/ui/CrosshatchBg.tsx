import { type ReactNode } from "react";

interface CrosshatchBgProps {
  children: ReactNode;
  className?: string;
}

export default function CrosshatchBg({
  children,
  className = "",
}: CrosshatchBgProps) {
  return (
    <div className={`crosshatch-bg ${className}`}>
      {children}
    </div>
  );
}
